"use client";

import Link from "next/link";
import { Plus, Orbit, Hourglass, Compass, Trash2, Sparkles, GitBranch } from "lucide-react";

interface JourneyItem {
  id: string;
  title: string;
  date: string;
  isActive?: boolean;
  dimension: "past" | "parallel" | "future";
}

interface SidebarProps {
  activeId?: string;
  onSelectJourney?: (id: string) => void;
  onDeleteData?: () => void;
}

export function Sidebar({ activeId = "future-2032", onSelectJourney, onDeleteData }: SidebarProps) {
  const journeys: JourneyItem[] = [
    {
      id: "future-2032",
      title: "Future You - 2032",
      date: "Today",
      isActive: true,
      dimension: "future",
    },
    {
      id: "design",
      title: "What if I chose Design?",
      date: "Dec 9",
      dimension: "parallel",
    },
    {
      id: "young-self",
      title: "My Younger Self",
      date: "Dec 8",
      dimension: "past",
    },
    {
      id: "startup",
      title: "Startup Reality",
      date: "Dec 1",
      dimension: "past",
    },
    {
      id: "abroad",
      title: "Moving Abroad",
      date: "Nov 24",
      dimension: "parallel",
    },
  ];

  return (
    <aside className="flex h-full w-72 flex-col justify-between border-r border-white/60 bg-white/40 p-5">
      <div>
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b1625] text-white">
            <Orbit className="h-4 w-4" />
          </div>
          <h3 className="font-display text-sm font-semibold text-[#1e1927]">
            Your Journeys
          </h3>
        </div>

        {/* + New Conversation Button */}
        <Link
          href="/choose"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1b1625] py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#2c243c] transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New Conversation</span>
        </Link>

        {/* Recent Journeys List (Screen 5 Mockup Match) */}
        <div className="mt-6 space-y-2">
          {journeys.map((j) => {
            const isSelected = activeId === j.id;

            let iconNode = <Orbit className="h-4 w-4" />;
            let iconBg = "bg-[#eeeafc] text-[#745df0]";
            if (j.dimension === "past") {
              iconNode = <Hourglass className="h-4 w-4" />;
              iconBg = "bg-[#fdede4] text-[#e88656]";
            } else if (j.dimension === "future") {
              iconNode = <Compass className="h-4 w-4" />;
              iconBg = "bg-[#e4f6fc] text-[#38b6db]";
            }

            return (
              <div
                key={j.id}
                onClick={() => onSelectJourney?.(j.id)}
                className={`flex items-center gap-3 rounded-2xl p-2.5 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white/90 shadow-sm border border-white/90"
                    : "hover:bg-white/50 text-[#5a5268]"
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${iconBg}`}
                >
                  {iconNode}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p
                    className={`truncate text-xs ${
                      isSelected
                        ? "font-semibold text-[#1e1927]"
                        : "font-medium text-[#5a5268]"
                    }`}
                  >
                    {j.title}
                  </p>
                  <span
                    className={`text-[10px] ${
                      isSelected
                        ? "text-[#745df0] font-semibold"
                        : "text-[#8c839c]"
                    }`}
                  >
                    {isSelected ? `Active · ${j.date}` : j.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Trajectory & Quick Links */}
      <div className="border-t border-white/50 pt-3 space-y-2">
        <Link
          href="/echo"
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white/70 py-2 text-[11px] font-semibold text-[#745df0] hover:bg-white border border-white/80 transition-colors shadow-sm"
        >
          <Sparkles className="h-3 w-3" />
          <span>View Echo Summary</span>
        </Link>
        <Link
          href="/timeline"
          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white/70 py-2 text-[11px] font-semibold text-[#1e1927] hover:bg-white border border-white/80 transition-colors shadow-sm"
        >
          <GitBranch className="h-3 w-3" />
          <span>Explore Timeline</span>
        </Link>
        {onDeleteData && (
          <button
            type="button"
            onClick={onDeleteData}
            className="flex w-full items-center justify-center gap-1.5 rounded-full border border-red-200 bg-white/60 py-2 text-[11px] font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3 w-3" />
            <span>Delete my data</span>
          </button>
        )}
      </div>
    </aside>
  );
}

