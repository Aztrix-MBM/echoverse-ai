"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface EchoCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  iconBg: string;
  delay?: number;
}

export function EchoCard({
  title,
  description,
  icon,
  iconBg,
  delay = 0,
}: EchoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="clay-surface rounded-[28px] p-6 shadow-md hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${iconBg}`}
        >
          {icon}
        </div>
        <h3 className="font-display text-sm font-semibold text-[#1e1927]">
          {title}
        </h3>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-[#5a5268]">{description}</p>
    </motion.div>
  );
}

