"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DimensionPortal } from "./DimensionPortal";

interface DimensionCardProps {
  id: "past" | "parallel" | "future";
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  href: string;
  isCenter?: boolean;
  badge?: string;
}

export function DimensionCard({
  id,
  title,
  description,
  icon,
  iconBg,
  href,
  isCenter = false,
  badge,
}: DimensionCardProps) {
  const router = useRouter();

  let clayClass = "clay-card-past";
  if (id === "parallel") clayClass = "clay-card-parallel";
  if (id === "future") clayClass = "clay-card-future";

  return (
    <motion.div
      onClick={() => router.push(href)}
      whileHover={{ y: isCenter ? -16 : -10, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[36px] sm:rounded-[42px] p-4 cursor-pointer transition-all duration-300 ${clayClass} ${
        isCenter ? "md:-translate-y-4 z-10" : ""
      }`}
      style={{ minHeight: "480px" }}
    >
      {/* Top Arched Scene Window Area */}
      <div className="relative h-60 w-full overflow-hidden rounded-[30px] border border-white/80 shadow-inner">
        <DimensionPortal dimension={id} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 text-center">
        <div>
          {/* Centered Floating Line Icon Badge */}
          <div className="mx-auto -mt-11 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg border border-white/95 z-20 relative">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full ${iconBg}`}
            >
              {icon}
            </div>
          </div>

          {/* Title & Badge */}
          <div className="mt-3 flex items-center justify-center gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1e1927]">
              {title}
            </h2>
            {badge && (
              <span className="rounded-full bg-[#745df0]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#745df0]">
                {badge}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-2 text-xs leading-relaxed text-[#5a5268] px-2 sm:px-4">
            {description}
          </p>
        </div>

        {/* Circular Action Arrow Button (Exact Mockup Match) */}
        <div className="mt-6 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full clay-circle-btn text-[#1e1927] border border-white/95 group-hover:bg-[#1b1625] group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

