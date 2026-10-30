"use client";

import { motion } from "framer-motion";

export function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 3D-effect Clay Spheres with subtle specular highlights and soft drop shadows */}
      {/* 1. Large Peach Marble Sphere */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[22%] left-[8%] hidden h-20 w-20 rounded-full bg-gradient-to-br from-[#ffffff] via-[#fedac2] to-[#f4b899] shadow-[0_15px_30px_rgba(232,134,86,0.22)] border border-white/60 md:block"
        style={{
          boxShadow:
            "0 20px 35px -5px rgba(232, 134, 86, 0.25), inset 0 3px 5px rgba(255, 255, 255, 0.95), inset 0 -4px 6px rgba(0, 0, 0, 0.08)",
        }}
      />

      {/* 2. Soft Lavender Sphere (Right) */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-[35%] right-[6%] hidden h-28 w-28 rounded-full bg-gradient-to-br from-[#ffffff] via-[#e5d8fb] to-[#c2aaf7] shadow-[0_20px_40px_rgba(116,93,240,0.25)] border border-white/70 lg:block"
        style={{
          boxShadow:
            "0 24px 45px -8px rgba(116, 93, 240, 0.28), inset 0 4px 6px rgba(255, 255, 255, 0.95), inset 0 -5px 8px rgba(0, 0, 0, 0.08)",
        }}
      />

      {/* 3. Small Cyan Pearl Sphere */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          x: [0, 6, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-[18%] left-[24%] hidden h-14 w-14 rounded-full bg-gradient-to-br from-[#ffffff] via-[#d4edf9] to-[#99d7ef] border border-white/60 sm:block"
        style={{
          boxShadow:
            "0 15px 25px -4px rgba(56, 182, 219, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.95), inset 0 -3px 4px rgba(0, 0, 0, 0.06)",
        }}
      />

      {/* 4. Tiny Floating Ambient Bead */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute top-[65%] right-[22%] h-8 w-8 rounded-full bg-white/90 border border-white"
        style={{
          boxShadow:
            "0 10px 20px rgba(110, 89, 140, 0.15), inset 0 2px 3px rgba(255, 255, 255, 1)",
        }}
      />
    </div>
  );
}

