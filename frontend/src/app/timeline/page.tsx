"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  GitBranch,
  Briefcase,
  MapPin,
  TrendingUp,
  CheckCircle2,
  Heart,
  AlertTriangle,
  Lightbulb,
  Orbit,
} from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { FLAGS } from "@/lib/flags";

interface TimelineNode {
  id: string;
  name: string;
  role: string;
  location: string;
  accent: string;
  borderClass: string;
  stability: string;
  growth: string;
  tradeoff: string;
  wisdom: string;
}

export default function TimelinePage() {
  if (!FLAGS.ENABLE_TIMELINE) {
    return (
      <Background>
        <Navbar />
        <main className="relative mx-auto flex min-h-[80vh] w-full max-w-xl flex-col items-center justify-center px-4 pt-28 text-center">
          <div className="glass-panel w-full rounded-[36px] border border-white/10 p-8 shadow-2xl">
            <h1 className="font-display text-2xl font-bold text-white">
              Timeline Explorer
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Multi-branch timeline visualization is scheduled for Phase 3+. In this MVP release, explore alternate decisions one reality at a time.
            </p>
            <div className="mt-6">
              <Link
                href="/choose"
                className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-purple-500 transition-all"
              >
                <span>Enter Dimension</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </Background>
    );
  }

  const nodes: TimelineNode[] = [
    {
      id: "current",
      name: "Present Path Anchor",
      role: "Software Systems Engineer",
      location: "San Francisco / Remote",
      accent: "from-purple-500 to-indigo-500",
      borderClass: "border-purple-500/40 shadow-[0_0_25px_rgba(139,92,246,0.25)]",
      stability: "High Predictability · Steady Financial Compounding",
      growth: "Deep Technical Mastery & Systems Scalability",
      tradeoff: "Moderate creative risk; routine may feel repetitive over years",
      wisdom: "Your technical foundation is rare and powerful. Don't underestimate what you're building right now.",
    },
    {
      id: "creative",
      name: "Creative Divergence",
      role: "Generative UX Director & Filmmaker",
      location: "Amsterdam, Netherlands",
      accent: "from-amber-500 to-rose-500",
      borderClass: "border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.25)]",
      stability: "Variable Income First 2 Years · High Scalable Upside Later",
      growth: "Extreme Visual Craft, Narrative Storytelling, Autonomy",
      tradeoff: "Initial isolation during the pivot; steep business learning curve",
      wisdom: "The fear of starting was 10x worse than the actual hardship. Action cured the anxiety immediately.",
    },
    {
      id: "startup",
      name: "Founder Singularity",
      role: "AI Workflow Startup Founder & CEO",
      location: "New York & Austin",
      accent: "from-rose-500 to-purple-600",
      borderClass: "border-rose-500/40 shadow-[0_0_25px_rgba(244,63,94,0.25)]",
      stability: "High Volatility · High Equity Upside",
      growth: "Executive Leadership, Relentless Resilience, Fundraising",
      tradeoff: "Significant personal sacrifices; long hours during early traction",
      wisdom: "Pick problems you genuinely care about, because passion is the only thing that outlasts a bad quarter.",
    },
    {
      id: "global",
      name: "Global Nomad Horizon",
      role: "Decentralized Systems Architect",
      location: "Singapore, Zurich & Tokyo",
      accent: "from-cyan-400 to-teal-500",
      borderClass: "border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.25)]",
      stability: "Strong Global Consulting Rates · High Mobility",
      growth: "Cross-Cultural Fluency, Sovereign Autonomy, International Network",
      tradeoff: "Shifting timezones and lack of permanent domestic roots",
      wisdom: "The world is dramatically smaller than you imagine. Your skills travel anywhere on earth.",
    },
  ];

  const [activeNode, setActiveNode] = useState<TimelineNode>(nodes[0]);

  return (
    <Background>
      <Navbar />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center pt-28 pb-16 px-4">
        {/* Top Header */}
        <div className="w-full flex items-center justify-between pb-6">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
          >
            ← Return to Conversation
          </Link>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <GitBranch className="h-4 w-4" />
            <span>Interactive Multiverse Graph</span>
          </span>
        </div>

        {/* Title */}
        <div className="text-center max-w-xl">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Your Timeline Explorer
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Click any divergent reality branch to inspect its milestones, lifestyle trade-offs, and counterfactual wisdom.
          </p>
        </div>

        {/* 2-Column Branching Map & Detail Console */}
        <div className="mt-12 grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Interactive Branch Tree (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-start gap-6 py-2">
              {/* Root Origin Node */}
              <div className="relative z-10 flex h-24 w-24 flex-shrink-0 flex-col items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-[0_0_30px_rgba(139,92,246,0.6)] border-2 border-white/40 mt-6">
                <span className="font-display text-sm font-bold">You</span>
                <span className="text-[10px] text-purple-200 font-mono mt-0.5">Anchor 2024</span>
              </div>

              {/* Branch Items List */}
              <div className="flex-1 space-y-3.5">
                {nodes.map((node) => {
                  const isSelected = activeNode.id === node.id;

                  return (
                    <motion.div
                      key={node.id}
                      onClick={() => setActiveNode(node)}
                      whileHover={{ x: 6 }}
                      className={`glass-panel group relative flex items-center justify-between rounded-2xl p-4 cursor-pointer transition-all duration-300 ${
                        isSelected
                          ? `bg-[#151226] ${node.borderClass} translate-x-2`
                          : "border-white/10 hover:border-white/20 hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`h-3 w-3 rounded-full bg-gradient-to-r ${node.accent} shadow-sm`}
                        />
                        <div>
                          <p className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                            {node.name}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {node.role} · <span className="text-slate-500">{node.location}</span>
                          </p>
                        </div>
                      </div>

                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs transition-colors ${
                          isSelected
                            ? "bg-purple-600 text-white shadow-md"
                            : "bg-white/5 text-slate-400 group-hover:bg-white/10 group-hover:text-white"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Node Detailed Telemetry Console (5 cols) */}
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel rounded-[36px] p-6 sm:p-8 lg:col-span-5 border border-white/15 shadow-2xl space-y-5"
          >
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-400">
                Timeline Node Coordinates
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                {activeNode.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {activeNode.role} · {activeNode.location}
              </p>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Financial & Lifestyle Reality</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {activeNode.stability}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold mb-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Skill & Personal Expansion</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {activeNode.growth}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center gap-2 text-amber-400 font-semibold mb-1">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Inherent Trade-off</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {activeNode.tradeoff}
                </p>
              </div>

              <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-3.5 shadow-inner">
                <div className="flex items-center gap-2 text-purple-300 font-semibold mb-1">
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>Other-Self Perspective</span>
                </div>
                <p className="text-slate-200 text-[11px] italic leading-relaxed">
                  &ldquo;{activeNode.wisdom}&rdquo;
                </p>
              </div>
            </div>

            <Link
              href="/chat"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-xs font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:brightness-110 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Converse with This Timeline Persona</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </main>
    </Background>
  );
}
