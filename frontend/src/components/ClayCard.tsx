"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ClayCardProps {
  children: ReactNode;
  variant?: "default" | "past" | "parallel" | "future";
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export function ClayCard({
  children,
  variant = "default",
  className = "",
  hoverEffect = false,
  onClick,
}: ClayCardProps) {
  let variantClass = "clay-surface";
  if (variant === "past") variantClass = "clay-card-past";
  if (variant === "parallel") variantClass = "clay-card-parallel";
  if (variant === "future") variantClass = "clay-card-future";

  const hoverClass = hoverEffect
    ? "hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
    : "";

  return (
    <motion.div
      onClick={onClick}
      className={`rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 ${variantClass} ${hoverClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}

