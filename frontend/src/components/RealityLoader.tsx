"use client";

import { motion } from "framer-motion";
import { Orbit } from "lucide-react";

interface RealityLoaderProps {
  statusText?: string;
}

export function RealityLoader({ statusText = "Generating your alternate timeline..." }: RealityLoaderProps) {
  return (
    <div className="w-full text-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#1e1927]">
          Crafting Your Reality...
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-medium text-[#5a5268]">
          {statusText}
        </p>

        {/* Indeterminate Pulse Orb */}
        <div className="mt-10 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [0.96, 1.04, 0.96],
              opacity: [0.85, 1, 0.85],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-tr from-[#745df0] to-[#38b6db] p-1 shadow-2xl"
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
              <Orbit className="h-8 w-8 animate-spin-slow" />
              <span className="mt-2 text-[11px] font-medium uppercase tracking-wider">
                Synthesizing
              </span>
            </div>
          </motion.div>
        </div>

        <p className="mt-10 font-display italic text-xs text-[#5a5268]">
          &ldquo;Every choice leads to a new version of you.&rdquo;
        </p>
      </motion.div>
    </div>
  );
}
