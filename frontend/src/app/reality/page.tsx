"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Background } from "@/components/Background";
import { RealityLoader } from "@/components/RealityLoader";
import { api, CreateSessionRequest } from "@/lib/api";

export default function RealityPage() {
  const router = useRouter();

  const [stage, setStage] = useState<number>(1);
  const [progressPercent, setProgressPercent] = useState<number>(28);

  const startRealityGeneration = async () => {
    const pendingRaw =
      typeof window !== "undefined"
        ? sessionStorage.getItem("echoverse_pending_setup")
        : null;

    let payload: CreateSessionRequest = {
      dimension: "parallel",
      decision: "What if I pursued a different creative career path?",
      current_goal: "College · Software Engineering",
      display_name: "Karthik",
    };

    if (pendingRaw) {
      try {
        payload = JSON.parse(pendingRaw);
      } catch {
        // use default fallback
      }
    }

    try {
      // Step 1: Understanding story
      setStage(1);
      setProgressPercent(28);

      await new Promise((r) => setTimeout(r, 800));

      // Step 2: Mapping possible paths
      setStage(2);
      setProgressPercent(48);

      let createdSessionId = "demo-session";
      try {
        const res = await api.createSession(payload);
        createdSessionId = res.session_id;
      } catch {
        // Fallback gracefully so UI flow continues smoothly
        createdSessionId = `session-${Date.now()}`;
      }

      await new Promise((r) => setTimeout(r, 900));

      // Step 3: Creating your other self
      setStage(3);
      setProgressPercent(68);

      await new Promise((r) => setTimeout(r, 1000));

      // Step 4: Aligning memories & Almost ready...
      setStage(4);
      setProgressPercent(100);

      await new Promise((r) => setTimeout(r, 700));

      // Seamless transition into the conversation experience
      router.push(`/chat?s=${createdSessionId}`);
    } catch {
      router.push("/chat");
    }
  };

  useEffect(() => {
    startRealityGeneration();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Background>
      <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10 pt-16">
        {/* Top Header */}
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/setup"
            className="inline-flex items-center gap-2 rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Edit Setup</span>
          </Link>
          <span className="font-display italic text-xs text-[#5a5268]">
            EchoVerse Reality Generation
          </span>
        </header>

        {/* Central Reality Loader */}
        <main className="mx-auto my-auto flex w-full max-w-4xl flex-col items-center py-6 text-center">
          <div className="clay-surface w-full rounded-[40px] p-8 md:p-12 shadow-2xl">
            <RealityLoader stage={stage} progressPercent={progressPercent} />
          </div>
        </main>

        <footer className="mx-auto w-full max-w-5xl text-center pt-2">
          <p className="text-[11px] text-[#8c839c]">
            Creating a grounded, emotionally resonant alternate self.
          </p>
        </footer>
      </div>
    </Background>
  );
}
