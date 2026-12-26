import Image from "next/image";
import { clsx } from "clsx";

type BrandLogoSize = "xs" | "sm" | "md" | "lg" | "hero";

interface BrandLogoProps {
  size?: BrandLogoSize;
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<BrandLogoSize, { box: string; px: number }> = {
  xs: { box: "h-6 w-6", px: 24 },
  sm: { box: "h-8 w-8", px: 32 },
  md: { box: "h-9 w-9", px: 36 },
  lg: { box: "h-14 w-14", px: 56 },
  hero: { box: "h-20 w-20 sm:h-24 sm:w-24", px: 96 },
};

/**
 * Circular emblem wrapper for the EchoVerse / AZTRIX brand logo.
 * Uses a slight inner scale to frame the circular clockwork emblem cleanly.
 */
export function BrandLogo({
  size = "md",
  className,
  priority = false,
}: BrandLogoProps) {
  const { box, px } = SIZE_CLASSES[size];

  return (
    <div
      className={clsx(
        "relative flex-shrink-0 overflow-hidden rounded-full border border-amber-300/35 bg-[#0b0914] shadow-[0_0_24px_rgba(168,85,247,0.3)]",
        box,
        className
      )}
    >
      <Image
        src="/assets/echoverse-logo.jpg"
        alt="EchoVerse Logo"
        width={px * 2}
        height={px * 2}
        priority={priority}
        className="h-full w-full scale-[1.08] object-cover"
      />
    </div>
  );
}
