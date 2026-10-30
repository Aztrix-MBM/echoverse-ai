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
import { CosmicBackground } from "@/components/CosmicBackground";
import { api, CreateSessionResponse, CreateSessionRequest } from "@/lib/api";

type StageIndex = 1 | 2 | 3 | 4;

export default function RealityPage() {
  const router = useRouter();

  const [stage, setStage] = useState<StageIndex>(1);
  const [sessionData, setSessionData] = useState<CreateSessionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasRegenerated, setHasRegenerated] = useState(false);
  const [isTimedOut, setIsTimedOut] = useState(false);

  const stagesList = [
    { num: 1, text: "Mapping your choices" },
    { num: 2, text: "Constructing timeline" },
    { num: 3, text: "Creating your alternate self" },
    { num: 4, text: "Reality created" },
  ];

  const createReality = async () => {
    setError(null);
    setIsTimedOut(false);
    setStage(1);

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

    // Set 30s timeout watchdog per Section 10.4
    const timeoutId = setTimeout(() => {
      setIsTimedOut(true);
    }, 30000);

    try {
      // Advance to stage 2 as network call takes off
      setStage(2);
      const res = await api.createSession(payload);

      // Advance to stage 3 briefly to complete real cycle
      setStage(3);
      await new Promise((r) => setTimeout(r, 400));

      setSessionData(res);
      setStage(4);
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      setError(errObj.message || "Failed to establish this alternate reality.");
    } finally {
      clearTimeout(timeoutId);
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
    <CosmicBackground>
      <div className="flex min-h-[100dvh] flex-col justify-between px-6 py-8 md:px-12 md:py-12">
        {/* Navigation Header */}
        <header className="mx-auto flex w-full max-w-2xl items-center justify-between">
          <Link
            href="/setup"
            className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-fast hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel rounded-sm px-2 py-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Edit Setup</span>
          </Link>
          <span className="text-xs text-text-muted">Step 3 of 3 · Reality Creation</span>
        </header>

        {/* Main Content */}
        <main className="mx-auto my-auto w-full max-w-2xl py-6">
          <AnimatePresence mode="wait">
            {/* Loading / Generating State */}
            {stage < 4 && !error && !isTimedOut && (
              <motion.div
                key="loading-stages"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="panel-glass rounded-md p-8 md:p-12 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-parallel/10 text-accent-parallel">
                  <Orbit className="h-8 w-8 animate-spin" style={{ animationDuration: "8s" }} />
                </div>

                <h1 className="mt-6 text-xl font-light text-text md:text-2xl">
                  Constructing Alternate Reality
                </h1>
                <p className="mt-2 text-sm text-text-muted">
                  Tracing the trajectory of your chosen path.
                </p>

                {/* Honest stage checklist */}
                <div className="mt-8 mx-auto max-w-sm space-y-3.5 text-left">
                  {stagesList.map((s) => {
                    const isDone = stage > s.num;
                    const isCurrent = stage === s.num;

                    return (
                      <div
                        key={s.num}
                        className={`flex items-center gap-3 text-sm transition-all duration-fast ${
                          isDone
                            ? "text-accent-parallel font-medium"
                            : isCurrent
                            ? "text-text font-medium"
                            : "text-text-muted/40"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-accent-parallel flex-shrink-0" />
                        ) : isCurrent ? (
                          <Loader2 className="h-4 w-4 animate-spin text-accent-parallel flex-shrink-0" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border border-surface-border flex-shrink-0" />
                        )}
                        <span>{s.text}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Timeout or Error State */}
            {(error || isTimedOut) && (
              <motion.div
                key="error-state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="panel-glass rounded-md p-8 text-center"
              >
                <AlertCircle className="mx-auto h-10 w-10 text-danger" />
                <h2 className="mt-4 text-lg font-medium text-text">
                  {isTimedOut
                    ? "This is taking longer than usual"
                    : "The reality connection was interrupted"}
                </h2>
                <p className="mt-2 text-sm text-text-muted max-w-md mx-auto">
                  {error || "The server reflection timed out. Please try again."}
                </p>
                <button
                  type="button"
                  onClick={createReality}
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-md bg-accent-parallel px-6 py-2.5 text-sm font-medium text-bg transition-all duration-fast hover:shadow-[0_0_24px_rgba(143,123,255,0.4)] cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Try Again</span>
                </button>
              </motion.div>
            )}

            {/* Reality Created State (Success) */}
            {stage === 4 && sessionData && (
              <motion.div
                key="reality-ready"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="panel-glass rounded-md p-6 md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-parallel/15 px-3 py-1 text-xs font-medium text-accent-parallel">
                    <Sparkles className="h-3.5 w-3.5" />
                    Reality Created
                  </span>
                  <span className="text-xs text-text-muted">Dimension: Parallel</span>
                </div>

                <h1 className="mt-4 text-hero font-light tracking-tight text-text">
                  Your Reality is Ready
                </h1>
                <p className="mt-2 text-sm text-text-muted">
                  This is one possible path based on what you shared.
                </p>

                {/* Timeline Preview Card */}
                <div className="mt-8 rounded-sm border border-accent-parallel/30 bg-surface p-6">
                  <span className="text-xs font-mono uppercase tracking-wider text-accent-parallel">
                    Alternate Self · Initial Trajectory
                  </span>

                  <div className="mt-4 space-y-4">
                    <div className="flex items-start gap-3">
                      <Briefcase className="mt-0.5 h-4 w-4 text-accent-parallel flex-shrink-0" />
                      <div>
                        <span className="text-xs text-text-muted">Career & Direction</span>
                        <p className="text-sm font-medium text-text mt-0.5">
                          {sessionData.timeline_preview.career}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-accent-parallel flex-shrink-0" />
                      <div>
                        <span className="text-xs text-text-muted">Setting / City</span>
                        <p className="text-sm font-medium text-text mt-0.5">
                          {sessionData.timeline_preview.city_or_setting}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    disabled={hasRegenerated}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-surface-border px-5 py-3 text-xs font-medium transition-all duration-fast ${
                      hasRegenerated
                        ? "cursor-not-allowed opacity-40 text-text-muted"
                        : "text-text hover:bg-surface cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{hasRegenerated ? "Regenerated (once)" : "Regenerate Trajectory"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push(`/chat?s=${sessionData.session_id}`)}
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-accent-parallel px-8 py-3.5 text-sm font-medium text-bg transition-all duration-fast hover:shadow-[0_0_24px_rgba(143,123,255,0.4)] active:scale-[0.98] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel"
                  >
                    <span>Begin Conversation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mx-auto w-full max-w-2xl text-center pt-2">
          <p className="text-xs text-text-muted/60">
            EchoVerse provides a simulated reflective experience, not a promise or prediction.
          </p>
        </footer>
      </div>
    </CosmicBackground>
  );
}
