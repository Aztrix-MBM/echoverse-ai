"use client";

import { useState, useId, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { CosmicBackground } from "@/components/CosmicBackground";

function SetupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dimension = searchParams.get("dimension") || "parallel";

  const [decision, setDecision] = useState("");
  const [currentGoal, setCurrentGoal] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [age, setAge] = useState<string>("");
  const [exploreFocus, setExploreFocus] = useState("");
  const [consent, setConsent] = useState(false);

  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const decisionId = useId();
  const goalId = useId();
  const nameId = useId();
  const ageId = useId();
  const focusId = useId();
  const consentId = useId();

  // Field validation
  const isDecisionValid = decision.trim().length >= 10 && decision.length <= 500;
  const isGoalValid = currentGoal.trim().length >= 5 && currentGoal.length <= 300;
  const isNameValid = displayName.length <= 40;
  const parsedAge = age.trim() === "" ? null : parseInt(age, 10);
  const isAgeValid =
    parsedAge === null || (!isNaN(parsedAge) && parsedAge >= 13 && parsedAge <= 100);
  const isFocusValid = exploreFocus.length <= 300;

  const isFormValid =
    isDecisionValid && isGoalValid && isNameValid && isAgeValid && isFocusValid && consent;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const setupPayload = {
      dimension,
      decision: decision.trim(),
      current_goal: currentGoal.trim(),
      display_name: displayName.trim() || undefined,
      age: parsedAge ?? undefined,
      explore_focus: exploreFocus.trim() || undefined,
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem("echoverse_pending_setup", JSON.stringify(setupPayload));
    }

    router.push("/reality");
  };

  const getMissingReason = () => {
    if (!isDecisionValid) return "Please enter the pivotal choice you want to explore (min 10 characters).";
    if (!isGoalValid) return "Please share what you are currently working towards (min 5 characters).";
    if (!isAgeValid) return "Age must be between 13 and 100 if provided.";
    if (!consent) return "Please review and check the privacy and data storage consent.";
    return null;
  };

  return (
    <div className="flex min-h-[100dvh] flex-col justify-between px-6 py-8 md:px-12 md:py-12">
      {/* Navigation Header */}
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between">
        <Link
          href="/choose"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-fast hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel rounded-sm px-2 py-1"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Choose Dimension</span>
        </Link>
        <span className="text-xs text-text-muted">Step 2 of 3 · Setup Reality</span>
      </header>

      {/* Setup Form Container */}
      <main className="mx-auto my-auto w-full max-w-2xl py-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="panel-glass rounded-md p-6 md:p-10"
        >
          <div>
            <span className="inline-flex items-center rounded-full bg-accent-parallel/15 px-3 py-1 text-xs font-medium text-accent-parallel">
              Parallel Reality Setup
            </span>
            <h1 className="text-hero font-light tracking-tight text-text mt-4">
              Anchor Your Reality
            </h1>
            <p className="mt-2 text-sm text-text-muted">
              Every reflection begins with a choice. Share one decision that you
              still reflect on.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
            {/* Field 1: Decision (Required, First per UX guide B3) */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor={decisionId}
                  className="text-sm font-medium text-text flex items-center gap-1.5"
                >
                  What is one decision you keep thinking about?
                  <span className="text-accent-parallel" aria-hidden="true">*</span>
                </label>
                {decision.length >= 400 && (
                  <span className="text-xs text-text-muted font-mono">
                    {decision.length}/500
                  </span>
                )}
              </div>
              <textarea
                id={decisionId}
                required
                rows={3}
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, decision: true }))}
                placeholder="e.g. I took the job in Chennai instead of the one in Bangalore"
                maxLength={500}
                aria-describedby={`${decisionId}-desc ${decisionId}-err`}
                className="mt-2 w-full rounded-sm border border-surface-border bg-bg-elev/80 px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:border-accent-parallel focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
              />
              <p id={`${decisionId}-desc`} className="mt-1 text-xs text-text-muted">
                Name the choice, the path you took, and what you left behind.
              </p>
              {touched.decision && !isDecisionValid && (
                <p id={`${decisionId}-err`} role="alert" className="mt-1 text-xs text-danger">
                  Please share your decision with at least 10 characters.
                </p>
              )}
            </div>

            {/* Field 2: Current Goal (Required) */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor={goalId}
                  className="text-sm font-medium text-text flex items-center gap-1.5"
                >
                  What are you working towards right now in your actual life?
                  <span className="text-accent-parallel" aria-hidden="true">*</span>
                </label>
                {currentGoal.length >= 240 && (
                  <span className="text-xs text-text-muted font-mono">
                    {currentGoal.length}/300
                  </span>
                )}
              </div>
              <input
                id={goalId}
                type="text"
                required
                value={currentGoal}
                onChange={(e) => setCurrentGoal(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, goal: true }))}
                placeholder="e.g. Transitioning into product leadership and building stable savings"
                maxLength={300}
                aria-describedby={`${goalId}-err`}
                className="mt-2 w-full rounded-sm border border-surface-border bg-bg-elev/80 px-4 py-3 text-sm text-text placeholder:text-text-muted/50 focus:border-accent-parallel focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
              />
              {touched.goal && !isGoalValid && (
                <p id={`${goalId}-err`} role="alert" className="mt-1 text-xs text-danger">
                  Please share your current focus (min 5 characters).
                </p>
              )}
            </div>

            {/* Optional Fields Row: Display Name & Age */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={nameId} className="text-sm font-medium text-text">
                  Display Name <span className="text-xs text-text-muted font-normal">(optional)</span>
                </label>
                <input
                  id={nameId}
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Alex"
                  maxLength={40}
                  className="mt-2 w-full rounded-sm border border-surface-border bg-bg-elev/80 px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 focus:border-accent-parallel focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
                />
              </div>

              <div>
                <label htmlFor={ageId} className="text-sm font-medium text-text">
                  Age <span className="text-xs text-text-muted font-normal">(optional, 13–100)</span>
                </label>
                <input
                  id={ageId}
                  type="number"
                  min={13}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, age: true }))}
                  placeholder="e.g. 27"
                  aria-describedby={`${ageId}-err`}
                  className="mt-2 w-full rounded-sm border border-surface-border bg-bg-elev/80 px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 focus:border-accent-parallel focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
                />
                {touched.age && !isAgeValid && (
                  <p id={`${ageId}-err`} role="alert" className="mt-1 text-xs text-danger">
                    Age must be a number between 13 and 100.
                  </p>
                )}
              </div>
            </div>

            {/* Field 5: What to explore (Optional) */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor={focusId} className="text-sm font-medium text-text">
                  What would you like to explore about this other path?{" "}
                  <span className="text-xs text-text-muted font-normal">(optional)</span>
                </label>
                {exploreFocus.length >= 240 && (
                  <span className="text-xs text-text-muted font-mono">
                    {exploreFocus.length}/300
                  </span>
                )}
              </div>
              <input
                id={focusId}
                type="text"
                value={exploreFocus}
                onChange={(e) => setExploreFocus(e.target.value)}
                placeholder="e.g. Did the tradeoffs feel worth it five years in?"
                maxLength={300}
                className="mt-2 w-full rounded-sm border border-surface-border bg-bg-elev/80 px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 focus:border-accent-parallel focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-parallel"
              />
            </div>

            {/* Privacy Notice & Consent Block (Section 9.4 & DPDP compliance) */}
            <div className="rounded-sm border border-surface-border bg-surface p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-parallel" />
                <div className="text-xs leading-relaxed text-text-muted">
                  <p className="font-medium text-text">Privacy & Anonymous Session</p>
                  <p className="mt-1">
                    We store your answers under an anonymous session key for up to 30 days
                    to let you resume your conversation. No password or email is collected.
                    You can delete your session and all generated messages at any time
                    directly from the chat menu.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 pt-3 border-t border-surface-border">
                <input
                  id={consentId}
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-surface-border bg-bg-elev text-accent-parallel focus:ring-accent-parallel"
                />
                <label htmlFor={consentId} className="text-xs font-medium text-text cursor-pointer">
                  I understand and agree to anonymous session storage for this reflection.
                </label>
              </div>
            </div>

            {/* Submit Button & Inline Feedback */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-medium transition-all duration-fast ${
                  isFormValid
                    ? "bg-accent-parallel text-bg hover:shadow-[0_0_24px_rgba(143,123,255,0.4)] active:scale-[0.99] cursor-pointer"
                    : "bg-surface text-text-muted/50 border border-surface-border cursor-not-allowed"
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-parallel`}
              >
                <span>Enter Reality</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-fast ${
                    isFormValid ? "group-hover:translate-x-1" : ""
                  }`}
                />
              </button>

              {!isFormValid && (
                <p className="mt-2 text-center text-xs text-text-muted">
                  {getMissingReason()}
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </main>

      <footer className="mx-auto w-full max-w-2xl text-center pt-2">
        <p className="text-xs text-text-muted/60">
          EchoVerse never gives medical, legal, or financial advice.
        </p>
      </footer>
    </div>
  );
}

export default function SetupPage() {
  return (
    <CosmicBackground>
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <SetupFormContent />
      </Suspense>
    </CosmicBackground>
  );
}
