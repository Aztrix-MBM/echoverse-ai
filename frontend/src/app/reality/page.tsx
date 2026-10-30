"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Orbit,
  Sparkles,
  MapPin,
  Briefcase,
  AlertCircle,
} from "lucide-react";
import { MockupBackground } from "@/components/MockupBackground";
import { api, CreateSessionResponse, CreateSessionRequest } from "@/lib/api";

type StageIndex = 1 | 2 | 3 | 4;

export default function RealityPage() {
  const router = useRouter();

  const [stage, setStage] = useState<StageIndex>(1);
  const [progressPercent, setProgressPercent] = useState(25);
  const [sessionData, setSessionData] = useState<CreateSessionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasRegenerated, setHasRegenerated] = useState(false);

  const stagesList = [
    { num: 1, text: "Understanding your story" },
    { num: 2, text: "Mapping possible paths" },
    { num: 3, text: "Creating your other self" },
    { num: 4, text: "Aligning memories & ready" },
  ];

  const createReality = async () => {
    setError(null);
    setStage(1);
    setProgressPercent(28);

    const pendingRaw = typeof window !== "undefined" ? sessionStorage.getItem("echoverse_pending_setup") : null;
    if (!pendingRaw) {
      router.replace("/setup");
      return;
    }

    let payload: CreateSessionRequest;
    try {
      payload = JSON.parse(pendingRaw);
    } catch {
      router.replace("/setup");
      return;
    }

    try {
      // Simulate real stage progression
      setTimeout(() => setProgressPercent(48), 500);
      setStage(2);

      const res = await api.createSession(payload);

      setTimeout(() => setProgressPercent(74), 1000);
      setStage(3);

      await new Promise((r) => setTimeout(r, 700));
      setProgressPercent(100);
      setSessionData(res);
      setStage(4);
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      setError(errObj.message || "Failed to establish this alternate reality.");
    }
  };

  useEffect(() => {
    createReality();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRegenerate = () => {
    if (hasRegenerated) return;
    setHasRegenerated(true);
    createReality();
  };

  return (
    <MockupBackground>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10">
        {/* Top Header */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/setup"
            className="inline-flex items-center gap-2 rounded-pill glass-pill px-4 py-2 text-xs font-medium text-text-primary shadow-sm hover:bg-white/90 transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Edit Setup</span>
          </Link>
          <span className="font-display italic text-xs text-text-secondary">
            EchoVerse Reality Engine
          </span>
        </header>

        {/* Central Content */}
        <main className="mx-auto my-auto flex w-full max-w-4xl flex-col items-center py-6 text-center">
          <AnimatePresence mode="wait">
            {/* Loading / Generating State (Screen 4 Exact Mockup Composition) */}
            {stage < 4 && !error && (
              <motion.div
                key="crafting-reality"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="glass-card w-full rounded-[40px] p-8 md:p-14 shadow-card"
              >
                {/* Title matching Mockup Screen 4 */}
                <h1 className="font-display text-4xl font-normal text-text-primary md:text-5xl">
                  Crafting Your Reality...
                </h1>
                <p className="mt-2 text-xs font-medium text-text-secondary md:text-sm">
                  Building a timeline based on your choices.
                </p>

                {/* 2-Column: Left Sculptural Glowing Orb Pod + Right Checklist */}
                <div className="mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                  {/* Left: Sculptural Pod with Glowing Sphere */}
                  <div className="relative flex items-center justify-center">
                    <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-4 border-white/80 bg-gradient-to-tr from-[#fedac2] via-[#f7d6e4] to-[#dfd0f8] shadow-2xl">
                      {/* Inner cosmic sphere */}
                      <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-tr from-[#7c62f2] via-[#9780f7] to-[#e4a478] shadow-inner animate-ambient">
                        <Orbit className="h-16 w-16 text-white/90 animate-spin" style={{ animationDuration: "10s" }} />
                      </div>
                      <div className="absolute -bottom-2 h-6 w-36 rounded-full bg-black/10 blur-md" />
                    </div>
                  </div>

                  {/* Right: Stage Checklist (Exact Mockup Match) */}
                  <div className="space-y-4 text-left">
                    {stagesList.map((s) => {
                      const isDone = stage > s.num;
                      const isCurrent = stage === s.num;

                      return (
                        <div
                          key={s.num}
                          className={`flex items-center gap-3 text-sm transition-all duration-300 ${
                            isDone
                              ? "text-text-primary font-medium"
                              : isCurrent
                              ? "text-accent-parallel font-medium"
                              : "text-text-tertiary/60"
                          }`}
                        >
                          {isDone ? (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-cta-dark text-white shadow-sm">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            </div>
                          ) : isCurrent ? (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-parallel/20 text-accent-parallel">
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            </div>
                          ) : (
                            <div className="h-5 w-5 rounded-full border border-gray-300 bg-white/50" />
                          )}
                          <span>{s.text}</span>
                        </div>
                      );
                    })}

                    <p className="pt-2 text-xs font-display italic text-text-secondary">
                      Almost ready...
                    </p>
                  </div>
                </div>

                {/* Bottom Progress Bar with Percentage (Exact Mockup Match) */}
                <div className="mt-12 mx-auto max-w-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/70 border border-white/80 p-0.5 shadow-inner">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent-past via-accent-parallel to-accent-future transition-all duration-500 ease-out"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold text-text-primary">
                      {progressPercent}%
                    </span>
                  </div>

                  <p className="mt-6 font-display italic text-xs text-text-secondary">
                    &ldquo;Every choice leads to a new version of you.&rdquo;
                  </p>
                </div>
              </motion.div>
            )}

            {/* Reality Created State (Success) */}
            {stage === 4 && sessionData && (
              <motion.div
                key="reality-ready"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="glass-card w-full rounded-[40px] p-8 md:p-12 shadow-card text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-accent-parallel/15 px-3 py-1 text-xs font-semibold text-accent-parallel">
                    Reality Created
                  </span>
                  <span className="text-xs text-text-secondary">Dimension: Parallel</span>
                </div>

                <h1 className="font-display mt-4 text-3xl font-normal text-text-primary md:text-5xl">
                  Your Reality is Ready
                </h1>
                <p className="mt-2 text-xs text-text-secondary md:text-sm">
                  Here is the alternate timeline formed by your choice.
                </p>

                {/* Trajectory Card */}
                <div className="mt-8 rounded-[28px] border border-white/80 bg-white/60 p-6 shadow-sm">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-accent-parallel font-semibold">
                    Alternate Self · Initial Trajectory
                  </span>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <Briefcase className="mt-0.5 h-4 w-4 text-accent-parallel flex-shrink-0" />
                      <div>
                        <span className="text-xs text-text-secondary">Career & Direction</span>
                        <p className="text-sm font-medium text-text-primary mt-0.5">
                          {sessionData.timeline_preview.career}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-accent-past flex-shrink-0" />
                      <div>
                        <span className="text-xs text-text-secondary">Setting / City</span>
                        <p className="text-sm font-medium text-text-primary mt-0.5">
                          {sessionData.timeline_preview.city_or_setting}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    disabled={hasRegenerated}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-pill border border-gray-300 bg-white/80 px-6 py-2.5 text-xs font-medium text-text-primary shadow-sm hover:bg-white transition-all cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{hasRegenerated ? "Regenerated (once)" : "Regenerate Trajectory"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push(`/chat?s=${sessionData.session_id}`)}
                    className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-pill bg-cta-dark px-8 py-3 text-xs font-medium text-white shadow-lg hover:bg-cta-dark-hover hover:shadow-glow transition-all cursor-pointer"
                  >
                    <span>Begin Conversation</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Error state */}
            {error && (
              <motion.div
                key="error-state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card w-full rounded-[36px] p-8 text-center shadow-card"
              >
                <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
                <h2 className="mt-4 font-display text-xl text-text-primary">
                  The reality connection was interrupted
                </h2>
                <p className="mt-2 text-xs text-text-secondary max-w-md mx-auto">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={createReality}
                  className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-pill bg-cta-dark px-6 py-2.5 text-xs font-medium text-white shadow-md hover:bg-cta-dark-hover cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Try Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mx-auto w-full max-w-5xl text-center pt-2">
          <p className="text-[11px] text-text-tertiary">
            EchoVerse provides an introspective simulation, not a promise or certainty.
          </p>
        </footer>
      </div>
    </MockupBackground>
  );
}
