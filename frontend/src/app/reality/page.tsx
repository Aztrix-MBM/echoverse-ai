"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Orbit, AlertCircle, RefreshCw } from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { api, CreateSessionRequest } from "@/lib/api";

export default function RealityPage() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runSynthesis = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    const pendingRaw =
      typeof window !== "undefined"
        ? sessionStorage.getItem("echoverse_pending_setup")
        : null;

    let payload: CreateSessionRequest = {
      dimension: "parallel",
      decision: "What if I chose a creative design & filmmaking path?",
      current_goal: "Explore an alternate path",
      display_name: "Traveler",
    };

    if (pendingRaw) {
      try {
        payload = JSON.parse(pendingRaw);
      } catch {
        // default fallback
      }
    }

    try {
      const res = await api.createSession(payload);
      if (res && res.session_id) {
        router.push(`/chat?s=${res.session_id}`);
      } else {
        throw new Error("Missing session ID in response");
      }
    } catch {
      setIsLoading(false);
      setErrorMessage("The reality connection was interrupted. Try again.");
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
            <span>Reality Synthesis</span>
          </span>
        </div>

        {/* Central Synthesis Card */}
        <div className="glass-panel w-full rounded-[40px] p-8 sm:p-12 border border-white/15 shadow-2xl relative overflow-hidden">
          {/* Indeterminate Luminous Pulse Core */}
          <div className="relative mx-auto flex h-52 w-52 items-center justify-center">
            {/* Spinning orbital dashes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.25)]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-cyan-400/20"
            />

            {/* Indeterminate pulsing core orb */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
                opacity: [0.85, 1, 0.85],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-32 w-32 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.55)] border border-white/30"
            >
              <Orbit className="h-8 w-8 text-white/90 animate-spin-slow" />
              <span className="text-[10px] text-purple-200 font-medium uppercase tracking-widest mt-2">
                Synthesizing
              </span>
            </motion.div>
          </div>

          {/* Heading & Honest Status */}
          <div className="mt-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Crafting Your Reality...
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-purple-200/80">
              Generating your counterfactual timeline based on your choices.
            </p>
          </div>

          {/* Error State / Retry Button */}
          {errorMessage ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 mx-auto max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-center"
            >
              <div className="flex items-center justify-center gap-2 text-sm text-red-300">
                <AlertCircle className="h-4 w-4" />
                <span>{errorMessage}</span>
              </div>
              <button
                type="button"
                onClick={runSynthesis}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Try again</span>
              </button>
            </motion.div>
          ) : (
            <div className="mt-10 mx-auto max-w-md text-center">
              <p className="font-display italic text-xs text-slate-400">
                &ldquo;Every choice leads to a new version of you.&rdquo;
              </p>
            </div>
          )}
        </div>
      </main>
    </Background>
  );
}
