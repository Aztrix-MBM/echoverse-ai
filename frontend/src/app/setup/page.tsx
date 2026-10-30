"use client";

import { useState, Suspense } from "react";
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
  Orbit,
  Hourglass,
  Compass,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";

function SetupTerminalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimension = searchParams.get("dimension") || "parallel";

  const [displayName, setDisplayName] = useState("Karthik");
  const [age, setAge] = useState("24");
  const [currentStage, setCurrentStage] = useState("Early Career");
  const [currentGoal, setCurrentGoal] = useState("Software Engineer building cloud systems");
  const [decision, setDecision] = useState("What if I pursued generative UX design and filmmaking full-time?");
  const [consent, setConsent] = useState(true);

  const isFormValid = decision.trim().length >= 8 && currentGoal.trim().length >= 3 && consent;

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

  const getDimensionIcon = () => {
    if (dimension === "past") return <Hourglass className="h-4 w-4 text-amber-400" />;
    if (dimension === "future") return <Compass className="h-4 w-4 text-cyan-400" />;
    return <Orbit className="h-4 w-4 text-purple-400" />;
  };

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

        {/* Step Indicator */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="font-semibold text-purple-300">Phase 1</span>
          <span>· Reality Calibration</span>
          <div className="flex items-center gap-1 ml-2">
            <span className="h-1.5 w-5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      {/* Main 2-Column Calibration Interface */}
      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Form Terminal (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel rounded-[36px] p-6 sm:p-10 lg:col-span-7 border border-white/15 shadow-2xl"
        >
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 border border-white/15">
              {getDimensionIcon()}
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
              {dimension} Reality Calibration
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl sm:text-4xl font-bold text-white">
            Calibrate Your Other Self
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Provide the coordinates of your present life so we can accurately simulate how that single pivot diverged your personal timeline.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Name & Age */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-purple-400" />
                  <span>Your Name</span>
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Karthik"
                  className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-purple-400" />
                  <span>Current Age</span>
                </label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
                />
              </div>
            </div>

            {/* Current Stage */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-purple-400" />
                <span>Life Stage</span>
              </label>
              <select
                value={currentStage}
                onChange={(e) => setCurrentStage(e.target.value)}
                className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs appearance-none cursor-pointer"
              >
                <option value="School / Student" className="bg-[#0e0c18] text-white">School / Student</option>
                <option value="College / University" className="bg-[#0e0c18] text-white">College / University</option>
                <option value="Early Career" className="bg-[#0e0c18] text-white">Early Career (First 5 Years)</option>
                <option value="Mid Career" className="bg-[#0e0c18] text-white">Mid Career / Senior Roles</option>
                <option value="Founder / Independent" className="bg-[#0e0c18] text-white">Founder / Independent Journey</option>
                <option value="Major Life Transition" className="bg-[#0e0c18] text-white">Major Life Transition</option>
              </select>
            </div>

            {/* Current Goal */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-purple-400" />
                <span>Your Real-World Trajectory (Present Path)</span>
              </label>
              <input
                type="text"
                value={currentGoal}
                onChange={(e) => setCurrentGoal(e.target.value)}
                placeholder="e.g. Software developer striving for senior role"
                required
                className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs"
              />
            </div>

            {/* The Choice to Explore */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                <span>The Divergent Choice (What if...?)</span>
              </label>
              <textarea
                rows={3}
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
                placeholder="Describe the decision or fork in the road you want to explore..."
                required
                className="cosmic-input w-full rounded-2xl py-3 px-4 text-xs resize-none"
              />
            </div>

            {/* Consent check */}
            <div className="pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-slate-400 text-xs">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-0"
                />
                <span>
                  I understand EchoVerse is a reflective, counterfactual self-discovery exploration tool for clarity and perspective.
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
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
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
          className="glass-panel hidden lg:flex flex-col justify-between rounded-[36px] p-8 lg:col-span-5 border border-white/15 min-h-[560px] shadow-2xl relative overflow-hidden"
        >
          {/* Top Hologram Status */}
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-300 uppercase tracking-wider">
                <Cpu className="h-3.5 w-3.5" />
                <span>Live Reality Preview</span>
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            </div>

            {/* Hologram Card Summary */}
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <span className="text-[10px] uppercase font-semibold text-slate-400">Target Persona</span>
              <h4 className="font-display text-xl font-bold text-white mt-1">
                {displayName || "Traveler"} · {dimension.toUpperCase()}
              </h4>
              <p className="mt-1 text-xs text-purple-300">
                Calibrating around age {age || "24"}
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
          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-center">
            <p className="text-[11px] text-slate-400">
              Safe, private, self-contained counterfactual reality sandbox.
            </p>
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
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <SetupTerminalContent />
      </Suspense>
    </Background>
  );
}
