"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Compass,
  Sparkles,
  KeyRound,
  Check,
  ArrowRight,
  Download,
  AlertCircle,
  RefreshCw,
  HeartHandshake,
  MessageSquare,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { api, EchoResponse, ApiError } from "@/lib/api";

function EchoContent() {
  const searchParams = useSearchParams();
  const [echo, setEcho] = useState<EchoResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const activeSessionId =
    searchParams.get("s") ||
    searchParams.get("session_id") ||
    (typeof window !== "undefined" ? localStorage.getItem("echoverse_session_id") : null);
  const chatHref = activeSessionId ? `/chat?s=${activeSessionId}` : "/choose";

  const loadEcho = useCallback(async () => {
    setLoading(true);
    setError(null);

    const sessionId = activeSessionId;

    if (!sessionId) {
      setError({
        code: "session_not_found",
        message: "This reality has faded. Start a new one.",
      });
      setLoading(false);
      return;
    }

    try {
      const data = await api.generateEcho(sessionId);
      setEcho(data);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      setError({
        code: apiErr.code || "echo_generation_failed",
        message: apiErr.message || "Something went wrong on our side. Please try again.",
        helpline: apiErr.helpline,
      });
    } finally {
      setLoading(false);
    }
  }, [activeSessionId]);

  useEffect(() => {
    loadEcho();
  }, [loadEcho]);

  const handleDownloadText = () => {
    if (!echo) return;
    const dateStr = new Date().toISOString().split("T")[0];
    const textContent = [
      "========================================",
      "         ECHOVERSE REFLECTION",
      "========================================",
      "",
      `TITLE: ${echo.title}`,
      `DATE:  ${dateStr}`,
      "",
      "----------------------------------------",
      "WHAT YOU EXPLORED",
      "----------------------------------------",
      echo.explored,
      "",
      "----------------------------------------",
      "WHAT THIS ALTERNATE REALITY REVEALED",
      "----------------------------------------",
      echo.alternate_revealed,
      "",
      "----------------------------------------",
      "THE CORE REFLECTION",
      "----------------------------------------",
      echo.body,
      "",
      "----------------------------------------",
      "CORE TAKEAWAY",
      "----------------------------------------",
      echo.takeaway,
      "",
      "========================================",
      "Generated with EchoVerse (Counterfactual Self-Reflection)",
    ].join("\n");

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `echoverse-reflection-${dateStr}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-5xl flex-col items-center justify-center pt-28 pb-16 px-4">
        {/* Top Header Navigation */}
        <div className="w-full flex items-center justify-between pb-6">
          <Link
            href={chatHref}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
          >
            ← Return to Conversation
          </Link>

          {echo && (
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5 text-purple-400" />
                  <span>Download as text</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* LOADING STATE: Indeterminate pulse only, no percentage */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="relative my-4 flex items-center justify-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-[2px] shadow-[0_0_60px_rgba(139,92,246,0.6)] animate-pulse">
                <div className="h-full w-full rounded-full bg-[#080710] flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-purple-300 animate-spin" style={{ animationDuration: "6s" }} />
                </div>
              </div>
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-white tracking-tight">
              Synthesizing Your Echo...
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-md">
              Reflecting on the choices, tradeoffs, and key moments you explored across this alternate trajectory.
            </p>
          </div>
        )}

        {/* ERROR STATE: Mapped to spec 11 and backend codes */}
        {!loading && error && (
          <div className="w-full max-w-xl my-12 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
            {error.code === "echo_not_available_after_safety_flag" ? (
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-4">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Support Resources
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {error.message}
                </p>
                {error.helpline && (
                  <div className="mt-4 w-full p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-left text-xs leading-relaxed text-slate-300 whitespace-pre-wrap font-mono">
                    {error.helpline}
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-all"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : error.code === "echo_not_ready" ? (
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Conversation Too Brief
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {error.message || "Have a short conversation first, then your Echo can reflect it."}
                </p>
                <Link
                  href={chatHref}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:brightness-110 transition-all"
                >
                  Continue Conversation
                </Link>
              </div>
            ) : error.code === "session_not_found" ? (
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Reality Not Found
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  This reality has faded. Start a new one.
                </p>
                <Link
                  href="/choose"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:brightness-110 transition-all"
                >
                  Choose a Dimension
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Unable to Generate Echo
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {error.message || "Something went wrong on our side. Please try again."}
                </p>
                <button
                  type="button"
                  onClick={loadEcho}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Try Again
                </button>
              </div>
            )}
          </div>
        )}

        {/* SUCCESS STATE: Real Echo fields only */}
        {!loading && !error && echo && (
          <>
            {/* Central Luminous Singularity Orb */}
            <div className="relative my-2 flex items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-[1.5px] shadow-[0_0_50px_rgba(139,92,246,0.6)]">
                <div className="h-full w-full rounded-full bg-[#080710] flex items-center justify-center">
                  <Sparkles className="h-7 w-7 text-purple-300" />
                </div>
              </div>
            </div>

            {/* Title & Synthesis Pill */}
            <div className="text-center mt-4 max-w-2xl">
              <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-300 mb-3">
                Reflection Synthesis Complete
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
                {echo.title}
              </h1>
            </div>

            {/* 3 Insight Cards Grid */}
            <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3 text-left">
              {/* Card 1: What You Explored */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    What You Explored
                  </h3>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  {echo.explored}
                </p>
              </motion.div>

              {/* Card 2: Alternate Reality Revealed */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.15)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-300 border border-purple-500/20 shadow-sm">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    What Was Revealed
                  </h3>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  {echo.alternate_revealed}
                </p>
              </motion.div>

              {/* Card 3: Core Takeaway */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-panel glass-panel-hover rounded-[32px] p-6 border border-cyan-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    Core Takeaway
                  </h3>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  {echo.takeaway}
                </p>
              </motion.div>
            </div>

            {/* Central Reflection Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 w-full rounded-[36px] border border-white/15 bg-gradient-to-r from-purple-900/30 via-indigo-900/20 to-purple-900/30 p-8 sm:p-10 shadow-2xl backdrop-blur-xl text-center relative overflow-hidden"
            >
              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400">
                  The Core Reflection
                </span>
                <p className="font-display italic text-base sm:text-lg leading-relaxed text-slate-100 mt-3 whitespace-pre-wrap">
                  &ldquo;{echo.body}&rdquo;
                </p>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleDownloadText}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3.5 text-xs font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:brightness-110 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download as text (.txt)</span>
              </button>

              <Link
                href={chatHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Continue Conversation</span>
              </Link>

              <Link
                href="/choose"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
              >
                <span>Explore Another Reality</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </main>
    </Background>
  );
}

export default function EchoPage() {
  return (
    <Suspense
      fallback={
        <Background>
          <Navbar />
          <div className="flex h-screen items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
          </div>
        </Background>
      }
    >
      <EchoContent />
    </Suspense>
  );
}
