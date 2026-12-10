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
import GlimmerVale from "@/components/glimmer/GlimmerVale";
import { GlimmerNav } from "@/components/landing/GlimmerNav";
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
        icon: <Hourglass className="h-4 w-4 text-amber-400" />,
        accentText: "text-amber-400",
        accentColor: "amber",
        defaultDecision: "Choosing computer engineering instead of literature back in college",
        placeholderDecision: "e.g. When I picked my college major, or accepted my very first job in 2020",
        decisionLabel: "The Past Decision / Turning Point (Required)",
        decisionSub: "Reflect on...",
        decisionHint: "The pivotal crossroad or early moment you wish to revisit with your younger self.",
        presentLabel: "Your Present Path / Goal (Required)",
        presentHint: "What you ended up pursuing—helps your younger self see how you grew.",
        btnGradient: "bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-[0_0_25px_rgba(245,158,11,0.4)]",
      };
    }
    if (dimension === "future") {
      return {
        name: "Future Reality",
        tagline: "Horizon Projection Calibration",
        icon: <Compass className="h-4 w-4 text-cyan-400" />,
        accentText: "text-cyan-400",
        accentColor: "cyan",
        defaultDecision: "What if I transition into leading an AI ethics research lab over the next decade?",
        placeholderDecision: "e.g. Scaling my current path over the next 10 years, or moving into leadership",
        decisionLabel: "The Horizon You Envision (Required)",
        decisionSub: "Looking ahead...",
        decisionHint: "The aspirational horizon or long-term compounding path you want to test.",
        presentLabel: "Your Present Starting Ground (Required)",
        presentHint: "Where you are today—gives your future self grounding context on your trajectory.",
        btnGradient: "bg-gradient-to-r from-cyan-500 to-blue-500 text-black shadow-[0_0_25px_rgba(6,182,212,0.4)]",
      };
    }
    return {
      name: "Parallel Reality",
      tagline: "Alternate Trajectory Calibration",
      icon: <Orbit className="h-4 w-4 text-purple-400" />,
      accentText: "text-purple-300",
      accentColor: "purple",
      defaultDecision: "What if I pursued generative UX design and filmmaking full-time?",
      placeholderDecision: "e.g. What if I studied architecture in Italy instead of computer science?",
      decisionLabel: "The Divergent Choice (Required)",
      decisionSub: "What if...?",
      decisionHint: "The specific crossroads or alternative path you wish to experience.",
      presentLabel: "Your Present Path / Goal (Required)",
      presentHint: "Helps your alternate self understand what you are comparing against.",
      btnGradient: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)]",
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
      age: parsedAge ?? undefined,
      explore_focus: decision.trim(),
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("echoverse_pending_setup", JSON.stringify(setupPayload));
    }

    router.push("/reality");
  };

  const getDimensionIcon = () => config.icon;

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-between pt-28 pb-16 px-4">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Dimensions</span>
        </Link>

        {/* Clean Header Badge (No Fake Steps) */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="font-semibold text-purple-300 capitalize">{dimension} Reality</span>
          <span>· Single Setup</span>
        </div>
      </div>

      {/* Main 2-Column Calibration Interface */}
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Form Terminal (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-[32px] p-6 sm:p-10 lg:col-span-7 border border-white/15 bg-[#0e0c1c]/95 shadow-xl"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 border border-white/15">
              {getDimensionIcon()}
            </div>
            <span className={`text-xs font-semibold uppercase tracking-wider ${config.accentText}`}>
              {config.tagline}
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl sm:text-4xl font-bold text-white">
            {config.name}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            {config.decisionHint}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* 1. Decision (First and Required) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span>{config.decisionLabel}</span>
                </span>
                <span className={`text-[10px] ${config.accentText}`}>{config.decisionSub}</span>
              </label>
              <textarea
                rows={3}
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
                placeholder={config.placeholderDecision}
                required
                className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs resize-none"
              />
              <p className="text-[11px] text-slate-500">
                {config.decisionHint}
              </p>
            </div>

            {/* 2. Current Path / Goal (Required) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-purple-400" />
                <span>{config.presentLabel}</span>
              </label>
              <input
                type="text"
                value={currentGoal}
                onChange={(e) => setCurrentGoal(e.target.value)}
                placeholder="e.g. Software developer working on cloud systems"
                required
                className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
              />
              <p className="text-[11px] text-slate-500">
                {config.presentHint}
              </p>
            </div>

            {/* 3 & 4. Name & Age (Optional, Below) */}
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
                  className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>Age (Optional)</span>
                </label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter your age"
                  className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
                />
              </div>
            </div>

            {/* Consent & Privacy Notice (Section 9.4) */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 text-xs">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-0"
                />
                <span>
                  I understand EchoVerse is a reflective simulation tool, not therapy, professional advice, or a prediction. My session is anonymous and private.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold transition-all duration-300 ${
                  isFormValid
                    ? `${config.btnGradient} hover:scale-[1.02] active:scale-[0.98] cursor-pointer`
                    : "bg-white/10 text-slate-500 cursor-not-allowed"
                }`}
              >
                <span>Synthesize Reality Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Right Live Preview Hologram (5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:flex flex-col justify-between rounded-[32px] p-8 lg:col-span-5 border border-white/15 bg-[#0e0c1c]/95 min-h-[560px] shadow-xl relative overflow-hidden"
        >
          {/* Top Status */}
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-300 uppercase tracking-wider">
                <Orbit className="h-3.5 w-3.5" />
                <span>Reality Preview</span>
              </span>
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
            </div>

            {/* Hologram Card Summary */}
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <span className="text-[10px] uppercase font-semibold text-slate-400">Target Persona</span>
              <h4 className="font-display text-xl font-bold text-white mt-1">
                {displayName || "Traveler"} · {dimension.toUpperCase()}
              </h4>
              <p className="mt-1 text-xs text-purple-300">
                {age ? `Calibrating around age ${age}` : "Reflective persona"}
              </p>

              <div className="mt-4 border-t border-white/10 pt-4 space-y-2 text-xs text-slate-300">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase block">Divergence Pivot:</span>
                  <p className="font-medium text-slate-200 mt-0.5 line-clamp-3">
                    &ldquo;{decision || "Specify your fork in the road..."}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Central Singularity Orbit Graphic */}
          <div className="relative z-10 my-auto flex items-center justify-center py-6">
            <div className="relative flex h-48 w-48 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-purple-500/30 border-dashed"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-indigo-400/20"
              />
              <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-purple-600/30 to-cyan-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.4)] backdrop-blur-md border border-white/30">
                <Sparkles className="h-8 w-8 text-purple-300 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Bottom Security & Grounding Seal */}
          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-center flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-purple-400" />
            <p className="text-[11px] text-slate-400">
              Private, anonymous counterfactual reality sandbox.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-slate-100 overflow-x-hidden">
      {/* Background: Seamless Glimmer Vale WebGL2 Environment */}
      <div className="fixed inset-0 z-0 h-screen w-full overflow-hidden pointer-events-auto">
        <GlimmerVale
          speed={35}
          scale={100}
          density={100}
          sparkle={50}
          background="#000000"
          skyTop="#3A3F8E"
          skyHorizon="#62649A"
        />
      </div>

      <GlimmerNav />

      <div className="relative z-10">
        <Suspense fallback={<div className="min-h-[100dvh]" />}>
          <SetupTerminalContent />
        </Suspense>
      </div>
    </div>
  );
}
