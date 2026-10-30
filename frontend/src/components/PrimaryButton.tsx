"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "dark" | "light" | "clay";
  icon?: boolean;
  className?: string;
}

export function PrimaryButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "dark",
  icon = true,
  className = "",
}: PrimaryButtonProps) {
  const baseClasses =
    "group inline-flex min-h-[46px] sm:min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 sm:px-8 py-3 text-xs sm:text-[13px] font-medium tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";

  let variantClasses = "";
  if (variant === "dark") {
    variantClasses =
      "bg-[#1b1625] text-white shadow-xl hover:bg-[#2c243c] shadow-[0_12px_28px_-6px_rgba(27,22,37,0.45)]";
  } else if (variant === "light") {
    variantClasses =
      "bg-white/90 text-[#1e1927] border border-white/90 shadow-md hover:bg-white";
  } else {
    variantClasses =
      "clay-pill text-[#1e1927] hover:bg-white shadow-md";
  }

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed hover:scale-100"
    : "cursor-pointer";

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={`${baseClasses} ${variantClasses} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
    >
      {content}
    </button>
  );
}

