"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { api, CreateSessionRequest } from "@/lib/api";
import { EchoVerseLoading } from "@/components/EchoVerseLoading";

export default function RealityPage() {
  const router = useRouter();
  const [hasError, setHasError] = useState(false);
  const attemptedRef = useRef(false);

  const runSynthesis = async () => {
    if (attemptedRef.current) return;
    attemptedRef.current = true;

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
        // fallback to default
      }
    }

    const attemptCreate = async (retriesLeft: number): Promise<void> => {
      try {
        const res = await api.createSession(payload);
        if (res && res.session_id) {
          router.push(`/chat?s=${res.session_id}`);
        } else {
          throw new Error("Missing session ID in response");
        }
      } catch (err) {
        if (retriesLeft > 0) {
          await new Promise((resolve) => setTimeout(resolve, 2500));
          return attemptCreate(retriesLeft - 1);
        }
        console.error("Reality synthesis error:", err);
        setHasError(true);
      }
    };

    await attemptCreate(1);
  };

  useEffect(() => {
    runSynthesis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main
      className="fixed inset-0 w-screen h-screen bg-[#000000] overflow-hidden flex items-center justify-center m-0 p-0"
      style={{
        margin: 0,
        padding: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* Pure Black Fullscreen Viewport with Centered Quantum Swirl */}
      <EchoVerseLoading />

      {/* Subtle Error Fallback Only If API Call Fails */}
      {hasError && (
        <div className="absolute bottom-6 z-50 text-center">
          <p className="text-xs text-red-400 mb-2">Connection interrupted.</p>
          <button
            type="button"
            onClick={() => {
              attemptedRef.current = false;
              setHasError(false);
              runSynthesis();
            }}
            className="text-xs text-slate-300 underline hover:text-white cursor-pointer"
          >
            Retry Reality Synthesis
          </button>
        </div>
      )}
    </main>
  );
}
