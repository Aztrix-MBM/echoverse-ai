"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface JourneyCardProps {
  id: string;
  title: string;
  dimension: "Past" | "Parallel" | "Future";
  badgeClass: string;
  image: string;
  summary: string;
  date: string;
}

export function JourneyCard({
  title,
  dimension,
  badgeClass,
  image,
  summary,
  date,
}: JourneyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/80 bg-white/80 p-3.5 shadow-md hover:shadow-xl transition-all"
      style={{
        boxShadow:
          "0 15px 35px -8px rgba(112, 89, 140, 0.12), inset 0 2px 3px rgba(255, 255, 255, 0.95)",
      }}
    >
      <div>
        {/* Top Thumbnail Image */}
        <div className="relative h-44 w-full overflow-hidden rounded-[20px] border border-white/70 shadow-sm">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Title & Badge */}
        <div className="mt-4 px-1.5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-[#1e1927]">
              {title}
            </h3>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${badgeClass}`}
            >
              {dimension}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#5a5268]">
            {summary}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-3 px-1.5">
        <span className="text-[11px] text-[#8c839c]">{date}</span>
        <Link
          href="/chat"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1e1927] shadow-sm border border-white/80 hover:bg-[#1b1625] hover:text-white transition-colors"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

