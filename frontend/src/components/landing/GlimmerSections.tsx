"use client";

import Link from "next/link";
import { ShieldCheck, HeartHandshake, Github, Linkedin, Globe, Code2 } from "lucide-react";
import { FLAGS } from "@/lib/flags";

export function GlimmerSections() {
  return (
    <div className="relative z-10 w-full bg-gradient-to-b from-transparent via-[#07060c]/90 to-[#05040a] px-4 sm:px-6 pt-20 pb-16">
      <div className="mx-auto max-w-6xl">
        {/* ── Section: How It Works ── */}
        <section id="journey" className="pt-12 pb-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/80">
              The Experience
            </span>
            <h2 className="font-display mt-3 text-3xl sm:text-5xl font-light tracking-wide text-white">
              How EchoVerse Operates
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-slate-300/80 leading-relaxed font-light">
              Grounded, non-prescriptive psychological reflection tailored to your pivotal moments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md">
              <span className="text-2xl font-display text-purple-300/60 font-light">01</span>
              <h4 className="font-display mt-3 text-lg font-normal text-white">
                Calibrate Turning Point
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 font-light">
                Define the decision, career branch, or memory crossroad that shaped the course of your life.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md">
              <span className="text-2xl font-display text-purple-300/60 font-light">02</span>
              <h4 className="font-display mt-3 text-lg font-normal text-white">
                Live Reality Dialogue
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 font-light">
                Speak directly with an alternate self whose outlook, trade-offs, and memories were sculpted by that pivot.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md">
              <span className="text-2xl font-display text-purple-300/60 font-light">03</span>
              <h4 className="font-display mt-3 text-lg font-normal text-white">
                Synthesize Your Echo
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 font-light">
                Receive an artifact with hidden insights, uncovered trade-offs, and map your path onto the interactive timeline.
              </p>
            </div>
          </div>
        </section>

        {/* ── Section: Safety & Grounding Notice ── */}
        <section className="py-12 my-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                <ShieldCheck className="h-4 w-4" />
                <span>Empathetic & Guardrailed Exploration</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-normal text-white">
                Thought Experiment, Safe Space & Clarity
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                EchoVerse is a reflective thought experiment designed to offer perspective and closure. It is not psychotherapy or medical counsel. If you or someone you know is in distress, free and confidential support is available 24/7.
              </p>
            </div>

            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-5 py-2.5 text-xs font-medium text-purple-200 transition-colors hover:bg-purple-500/20 whitespace-nowrap"
            >
              <HeartHandshake className="h-4 w-4 text-purple-300" />
              <span>Find a Global Helpline</span>
            </a>
          </div>
        </section>

        {/* ── Section: Creator / Architect ── */}
        <section className="pt-10 pb-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-purple-300 shadow-[0_0_25px_rgba(168,85,247,0.25)]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-purple-300/80 block">
                Architect & Developer
              </span>
              <h4 className="font-display text-lg font-medium text-white tracking-wide">
                AZTRIX
              </h4>
              <p className="text-xs text-slate-400 font-light">
                Muthubala Murugan · Engineering Parallel Realms
              </p>
            </div>
          </div>

          {/* Social / Portfolio Links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://aztrix-mbm.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <Globe className="h-3.5 w-3.5 text-purple-300 transition-transform group-hover:scale-110" />
              <span>Portfolio</span>
            </a>

            <a
              href="https://github.com/Aztrix-MBM"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <Github className="h-3.5 w-3.5 text-purple-300 transition-transform group-hover:scale-110" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/muthubala-murugan-814049383"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <Linkedin className="h-3.5 w-3.5 text-purple-300 transition-transform group-hover:scale-110" />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="pt-8 pb-10 border-t border-white/5 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-light">
          <div>
            <span className="font-display tracking-[0.2em] uppercase text-white/90">ECHOVERSE</span>
            <span className="ml-3 text-slate-500">© 2026 AZTRIX. Every choice creates an echo.</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400">
            <Link href="/choose" className="hover:text-white transition-colors">
              Choose Dimension
            </Link>
            {FLAGS.ENABLE_TIMELINE && (
              <Link href="/timeline" className="hover:text-white transition-colors">
                Timeline
              </Link>
            )}
            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-300 transition-colors"
            >
              Crisis Support
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

