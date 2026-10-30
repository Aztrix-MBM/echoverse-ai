"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Orbit,
  Sparkles,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { api, CreateSessionRequest } from "@/lib/api";

export default function RealityPage() {
  const router = useRouter();

  const [stage, setStage] = useState<number>(1);
  const [progressPercent, setProgressPercent] = useState<number>(18);
  const [statusLog, setStatusLog] = useState<string>("Analyzing your choice coordinates...");

  const stagesList = [
    { num: 1, label: "Deconstructing Choice Coordinates", detail: "Mapping decision pivots & present values" },
    { num: 2, label: "Synthesizing Counterfactual Timeline", detail: "Simulating career, location & social shifts" },
    { num: 3, label: "Calibrating Alternate Self Outlook", detail: "Aligning memories, lessons, and psychological tone" },
    { num: 4, label: "Reality Convergence Complete", detail: "Establishing direct conversational gateway" },
  ];

  const runSynthesis = async () => {
    const pendingRaw =
      typeof window !== "undefined"
        ? sessionStorage.getItem("echoverse_pending_setup")
        : null;

    let payload: CreateSessionRequest = {
      dimension: "parallel",
      decision: "What if I chose a creative design & filmmaking path?",
      current_goal: "Early Career · Software Engineering",
      display_name: "Karthik",
    };

    if (pendingRaw) {
      try {
        payload = JSON.parse(pendingRaw);
      } catch {
        // default fallback
      }
    }

    try {
      // Step 1
      setStage(1);
      setProgressPercent(28);
      setStatusLog("Deconstructing life crossroads and core aspirations...");
      await new Promise((r) => setTimeout(r, 700));

      // Step 2 & API trigger
      setStage(2);
      setProgressPercent(55);
      setStatusLog("Generating branching milestones and lifestyle divergence...");

      let sessionId = "demo-session";
      try {
        const res = await api.createSession(payload);
        sessionId = res.session_id;
      } catch {
        sessionId = `session-${Date.now()}`;
      }

      await new Promise((r) => setTimeout(r, 800));

      // Step 3
      setStage(3);
      setProgressPercent(82);
      setStatusLog("Infusing authentic memories and reflections into your other self...");
      await new Promise((r) => setTimeout(r, 900));

      // Step 4 Complete
      setStage(4);
      setProgressPercent(100);
      setStatusLog("Convergence locked. Entering reality...");
      await new Promise((r) => setTimeout(r, 600));

      router.push(`/chat?s=${sessionId}`);
    } catch {
      router.push("/chat");
    }
  };

  useEffect(() => {
    runSynthesis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center pt-28 pb-16 px-4 text-center">
        {/* Top Header */}
        <div className="w-full flex items-center justify-between pb-8">
          <Link
            href="/setup"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Recalibrate</span>
          </Link>

          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
            <Orbit className="h-3.5 w-3.5 animate-spin-slow" />
            <span>Quantum Timeline Synthesis</span>
          </span>
        </div>

        {/* Central Synthesis Card */}
        <div className="glass-panel w-full rounded-[40px] p-8 sm:p-12 border border-white/15 shadow-2xl relative overflow-hidden">
          {/* Luminous Singularity Core */}
          <div className="relative mx-auto flex h-52 w-52 items-center justify-center">
            {/* Spinning orbital dashes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/40 shadow-[0_0_25px_rgba(139,92,246,0.3)]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-cyan-400/30"
            />

            {/* Pulsing core orb */}
            <div className="h-32 w-32 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.6)] border border-white/40">
              <span className="font-mono text-2xl font-bold text-white tracking-wider">
                {progressPercent}%
              </span>
              <span className="text-[10px] text-purple-200 font-medium uppercase tracking-widest mt-0.5">
                Convergence
              </span>
            </div>
          </div>

          {/* Heading & Status Log */}
          <div className="mt-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Crafting Your Reality...
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-purple-300 font-mono">
              &gt; {statusLog}
            </p>
          </div>

          {/* Progress Checklist Grid */}
          <div className="mt-10 mx-auto max-w-lg space-y-3.5 text-left">
            {stagesList.map((s) => {
              const isDone = stage > s.num;
              const isCurrent = stage === s.num;

              return (
                <div
                  key={s.num}
                  className={`flex items-start gap-3.5 rounded-2xl p-3 border transition-all duration-300 ${
                    isDone
                      ? "bg-white/5 border-emerald-500/30 text-white"
                      : isCurrent
                      ? "bg-purple-500/10 border-purple-500/40 text-purple-200 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                      : "bg-white/[0.02] border-white/5 text-slate-500"
                  }`}
                >
                  <div className="mt-0.5">
                    {isDone ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-black shadow-sm">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                    ) : isCurrent ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      </div>
                    ) : (
                      <div className="h-5 w-5 rounded-full border border-white/20 bg-white/5" />
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-semibold">{s.label}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{s.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Progress Track */}
          <div className="mt-10 mx-auto max-w-md">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                style={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <p className="mt-5 font-display italic text-xs text-slate-400">
              &ldquo;Every choice leads to a new version of you.&rdquo;
            </p>
          </div>
        </div>
      </main>
    </Background>
  );
}
