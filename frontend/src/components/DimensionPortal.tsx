"use client";

import { motion } from "framer-motion";

interface DimensionPortalProps {
  dimension: "past" | "parallel" | "future" | "setup";
  className?: string;
}

export function DimensionPortal({ dimension, className = "" }: DimensionPortalProps) {
  if (dimension === "past") {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[28px] ${className}`}>
        <svg
          className="h-full w-full object-cover"
          viewBox="0 0 340 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="pastSky" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#fde0c8" />
              <stop offset="40%" stopColor="#f8a77a" />
              <stop offset="75%" stopColor="#e87642" />
              <stop offset="100%" stopColor="#c55325" />
            </linearGradient>
            <radialGradient id="pastSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#ffe6d4" stopOpacity="0.8" />
              <stop offset="80%" stopColor="#f8a77a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f8a77a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pastWater" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#c55325" />
              <stop offset="40%" stopColor="#e88554" />
              <stop offset="100%" stopColor="#fbd3b6" />
            </linearGradient>
          </defs>

          {/* Sunset Sky */}
          <rect width="340" height="320" fill="url(#pastSky)" />

          {/* Glowing Horizon Sun */}
          <circle cx="170" cy="180" r="110" fill="url(#pastSun)" />

          {/* Distant Mountain Silhouettes */}
          <path
            d="M -20 200 L 60 150 L 130 185 L 210 135 L 290 190 L 360 160 L 360 220 L -20 220 Z"
            fill="#a6431d"
            opacity="0.85"
          />

          {/* Water Surface */}
          <rect y="210" width="340" height="110" fill="url(#pastWater)" />

          {/* Sun Reflection on Water */}
          <ellipse cx="170" cy="225" rx="60" ry="12" fill="#fff" opacity="0.6" />

          {/* Foreground Terrace & Seated Silhouette Figure */}
          <path
            d="M 50 320 C 50 260, 110 240, 170 240 C 230 240, 290 260, 290 320 Z"
            fill="#34160c"
          />
          <circle cx="170" cy="225" r="11" fill="#34160c" />
          <path
            d="M 160 236 C 160 236, 170 233, 180 236 L 186 265 C 180 270, 160 270, 154 265 Z"
            fill="#34160c"
          />
          <ellipse cx="170" cy="265" rx="32" ry="12" fill="#34160c" />
        </svg>
      </div>
    );
  }

  if (dimension === "parallel") {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[28px] ${className}`}>
        <svg
          className="h-full w-full object-cover"
          viewBox="0 0 340 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="parallelSky" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#eedffc" />
              <stop offset="35%" stopColor="#c8aaf8" />
              <stop offset="70%" stopColor="#8b68e8" />
              <stop offset="100%" stopColor="#4a2ca0" />
            </linearGradient>
            <radialGradient id="parallelGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#d5bdfc" stopOpacity="0.7" />
              <stop offset="80%" stopColor="#7a55e0" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#7a55e0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Twilight Sky */}
          <rect width="340" height="320" fill="url(#parallelSky)" />

          {/* Cosmic Aura */}
          <circle cx="170" cy="150" r="130" fill="url(#parallelGlow)" />

          {/* Concentric Glowing Double Orbital Rings in the Sky */}
          <ellipse
            cx="170"
            cy="150"
            rx="95"
            ry="95"
            stroke="#ffffff"
            strokeWidth="3.5"
            fill="none"
            opacity="0.9"
            filter="drop-shadow(0 0 8px rgba(255,255,255,0.8))"
          />
          <ellipse
            cx="170"
            cy="150"
            rx="65"
            ry="65"
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="none"
            opacity="0.95"
            filter="drop-shadow(0 0 12px rgba(255,255,255,0.9))"
          />
          <circle cx="170" cy="150" r="16" fill="#ffffff" filter="drop-shadow(0 0 15px #ffffff)" />

          {/* Reflective Water Surface */}
          <rect y="230" width="340" height="90" fill="#321a72" />
          <ellipse cx="170" cy="245" rx="55" ry="8" fill="#fff" opacity="0.5" />

          {/* Central Platform & Meditating Silhouette Figure */}
          <path
            d="M 60 320 C 60 270, 110 250, 170 250 C 230 250, 280 270, 280 320 Z"
            fill="#180a3c"
          />
          <circle cx="170" cy="235" r="11" fill="#180a3c" />
          <path
            d="M 160 246 C 160 246, 170 243, 180 246 L 186 272 C 180 278, 160 278, 154 272 Z"
            fill="#180a3c"
          />
          <ellipse cx="170" cy="275" rx="32" ry="12" fill="#180a3c" />
        </svg>
      </div>
    );
  }

  if (dimension === "future") {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[28px] ${className}`}>
        <svg
          className="h-full w-full object-cover"
          viewBox="0 0 340 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="futureSky" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#f0faff" />
              <stop offset="35%" stopColor="#c5edfb" />
              <stop offset="70%" stopColor="#67cdf0" />
              <stop offset="100%" stopColor="#1e9ecb" />
            </linearGradient>
            <radialGradient id="futureSun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#d9f4fd" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#38b6db" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#38b6db" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Morning Cyan Sky */}
          <rect width="340" height="320" fill="url(#futureSky)" />

          {/* Sun Flare */}
          <circle cx="170" cy="140" r="120" fill="url(#futureSun)" />

          {/* Futuristic Skyline Spire Towers */}
          <rect x="75" y="120" width="16" height="110" rx="3" fill="#ffffff" opacity="0.9" />
          <polygon points="75,120 83,85 91,120" fill="#ffffff" opacity="0.9" />

          <rect x="110" y="90" width="22" height="140" rx="4" fill="#ffffff" opacity="0.95" />
          <polygon points="110,90 121,50 132,90" fill="#ffffff" opacity="0.95" />

          <rect x="195" y="100" width="20" height="130" rx="4" fill="#ffffff" opacity="0.95" />
          <polygon points="195,100 205,65 215,100" fill="#ffffff" opacity="0.95" />

          <rect x="235" y="130" width="18" height="100" rx="3" fill="#ffffff" opacity="0.9" />
          <polygon points="235,130 244,95 253,130" fill="#ffffff" opacity="0.9" />

          {/* Base Terrace & Silhouette Figure */}
          <rect y="225" width="340" height="95" fill="#135b75" />
          <ellipse cx="170" cy="235" rx="50" ry="8" fill="#fff" opacity="0.6" />

          <path
            d="M 60 320 C 60 270, 110 250, 170 250 C 230 250, 280 270, 280 320 Z"
            fill="#0b3747"
          />
          <circle cx="170" cy="235" r="11" fill="#0b3747" />
          <path
            d="M 160 246 C 160 246, 170 243, 180 246 L 186 272 C 180 278, 160 278, 154 272 Z"
            fill="#0b3747"
          />
          <ellipse cx="170" cy="275" rx="32" ry="12" fill="#0b3747" />
        </svg>
      </div>
    );
  }

  // Setup Portal Archway
  return (
    <div className={`relative h-full w-full overflow-hidden rounded-[40px] ${className}`}>
      <svg
        className="h-full w-full object-cover"
        viewBox="0 0 500 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="setupSky" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#e3f0fc" />
            <stop offset="35%" stopColor="#f3e5f7" />
            <stop offset="70%" stopColor="#fedac2" />
            <stop offset="100%" stopColor="#f7ba94" />
          </linearGradient>
          <radialGradient id="setupSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#ffe6d5" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#f7ba94" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f7ba94" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop Sky */}
        <rect width="500" height="700" fill="url(#setupSky)" />

        {/* Glowing Sun */}
        <circle cx="280" cy="380" r="180" fill="url(#setupSun)" />

        {/* Mountain Silhouettes */}
        <path
          d="M 0 440 L 120 370 L 220 420 L 340 350 L 440 410 L 500 375 L 500 700 L 0 700 Z"
          fill="#c0856d"
          opacity="0.8"
        />

        {/* Lake Water Surface */}
        <rect y="430" width="500" height="270" fill="#fbd3ba" />
        <ellipse cx="280" cy="460" rx="90" ry="15" fill="#fff" opacity="0.6" />

        {/* Arched Architectural Opening Framing the Landscape */}
        <path
          d="M 0 0 L 500 0 L 500 700 L 0 700 Z M 100 700 L 100 300 C 100 160, 200 80, 320 80 C 440 80, 480 180, 480 300 L 480 700 Z"
          fill="#fbf5ee"
        />

        {/* Figure with backpack standing / sitting on the right edge looking into portal */}
        <g transform="translate(390, 520) scale(0.9)">
          <ellipse cx="0" cy="50" rx="35" ry="10" fill="rgba(60,40,75,0.3)" />
          {/* Head */}
          <circle cx="0" cy="-35" r="14" fill="#1b1625" />
          {/* Backpack */}
          <rect x="-24" y="-18" width="16" height="28" rx="6" fill="#1b1625" />
          {/* Torso */}
          <path
            d="M -10 -20 C -5 -24, 5 -24, 10 -20 L 16 15 C 10 20, -10 20, -16 15 Z"
            fill="#1b1625"
          />
          {/* Legs */}
          <ellipse cx="0" cy="28" rx="26" ry="12" fill="#1b1625" />
        </g>
      </svg>
    </div>
  );
}

