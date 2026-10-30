"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Calendar,
  Briefcase,
  Target,
  Sparkles,
} from "lucide-react";
import { Background } from "@/components/Background";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { DimensionPortal } from "@/components/DimensionPortal";

function SetupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimension = searchParams.get("dimension") || "parallel";

  const [displayName, setDisplayName] = useState("");
  const [age, setAge] = useState("");
  const [currentStage, setCurrentStage] = useState("College");
  const [currentGoal, setCurrentGoal] = useState("");
  const [decision, setDecision] = useState("");
  const [consent, setConsent] = useState(true);

  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const isDecisionValid = decision.trim().length >= 5;
  const isGoalValid = currentGoal.trim().length >= 2;
  const isFormValid = isDecisionValid && isGoalValid && consent;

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

  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between p-4 md:p-8 lg:p-10 pt-16">
      {/* Top Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2 rounded-full clay-pill px-4 py-2 text-xs font-medium text-[#1e1927] shadow-sm hover:bg-white transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </Link>

        {/* Step indicator (Screen 3 Exact Mockup Match) */}
        <div className="flex items-center gap-2 text-xs text-[#5a5268] font-medium">
          <span>Step 1 of 3</span>
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-4 rounded-full bg-[#1b1625]" />
            <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          </div>
        </div>
      </header>

      {/* Main 2-Column Container (Left Form + Right Archway Portal Window) */}
      <main className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-8 py-6 lg:grid-cols-12">
        {/* Left Column: Clay Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="clay-surface rounded-[36px] sm:rounded-[42px] p-6 sm:p-10 lg:col-span-7 flex flex-col justify-between shadow-xl"
        >
          <div>
            <span className="rounded-full bg-[#745df0]/10 px-3 py-1 text-xs font-semibold text-[#745df0] uppercase tracking-wider">
              {dimension} Reality
            </span>

            <h1 className="font-display mt-3 text-3xl font-normal text-[#1e1927] md:text-4xl">
              Let&apos;s Create Your Reality
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5a5268] md:text-sm">
              Tell us a bit about yourself. This helps create a more meaningful conversation.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {/* Row 1: Your Name & Age */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  id="name"
                  label="Your Name"
                  placeholder="e.g. Karthik"
                  icon={<User className="h-4 w-4" />}
                  value={displayName}
                  onChange={setDisplayName}
                />
                <InputField
                  id="age"
                  label="Age"
                  placeholder="e.g. 20"
                  icon={<Calendar className="h-4 w-4" />}
                  value={age}
                  onChange={setAge}
                />
              </div>

              {/* Row 2: Current Stage */}
              <InputField
                id="stage"
                label="Current Stage"
                icon={<Briefcase className="h-4 w-4" />}
                value={currentStage}
                onChange={setCurrentStage}
                options={["School / Teen", "College", "Early Career", "Mid Career", "Career Transition", "Exploring Possibilities"]}
              />

              {/* Row 3: Your Goals */}
              <InputField
                id="goals"
                label="Your Goals"
                placeholder="e.g. Become a software developer"
                icon={<Target className="h-4 w-4" />}
                value={currentGoal}
                onChange={setCurrentGoal}
                required
                error={touched.currentGoal && !isGoalValid ? "Please describe your current goal." : undefined}
              />

              {/* Row 4: What would you like to explore? */}
              <InputField
                id="decision"
                label="What would you like to explore?"
                placeholder="e.g. What if I had chosen a different career?"
                icon={<Sparkles className="h-4 w-4" />}
                value={decision}
                onChange={setDecision}
                isTextArea={true}
                rows={3}
                required
                error={touched.decision && !isDecisionValid ? "Please share what you would like to explore." : undefined}
              />

              {/* Submit Button */}
              <div className="pt-2">
                <PrimaryButton
                  type="submit"
                  disabled={!isFormValid}
                  className="w-full"
                >
                  Create My Reality
                </PrimaryButton>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right Column: Architectural Archway Scene with Figure (Exact Mockup Match, 5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative hidden min-h-[520px] flex-col items-center justify-center overflow-hidden rounded-[40px] border-2 border-white/85 shadow-xl lg:col-span-5 lg:flex"
        >
          <DimensionPortal dimension="setup" />
        </motion.div>
      </main>

      <footer className="mx-auto w-full max-w-6xl text-center pt-2">
        <p className="text-[11px] text-[#8c839c]">
          EchoVerse is a reflective tool for self-discovery and personal reflection.
        </p>
      </footer>
    </div>
  );
}

export default function SetupPage() {
  return (
    <Background>
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <SetupFormContent />
      </Suspense>
    </Background>
  );
}
