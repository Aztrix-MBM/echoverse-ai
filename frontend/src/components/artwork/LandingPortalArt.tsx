export function LandingPortalArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[36px] sm:rounded-[44px]">
      <svg
        className="h-full w-full object-cover"
        viewBox="0 0 1200 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Sky & Horizon Gradient */}
          <linearGradient id="skyGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#dce8f8" />
            <stop offset="35%" stopColor="#eedcf4" />
            <stop offset="65%" stopColor="#fbe0cf" />
            <stop offset="85%" stopColor="#ffd8b8" />
            <stop offset="100%" stopColor="#f8cbaf" />
          </linearGradient>

          {/* Water reflection gradient */}
          <linearGradient id="waterGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#f8cbaf" />
            <stop offset="25%" stopColor="#fad7c3" />
            <stop offset="70%" stopColor="#edd8f0" />
            <stop offset="100%" stopColor="#e4ddf7" />
          </linearGradient>

          {/* Golden sun flare */}
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#ffe4c4" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f8a77a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f8a77a" stopOpacity="0" />
          </radialGradient>

          {/* Sandstone Arch Gradients */}
          <linearGradient id="archOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7efe8" />
            <stop offset="50%" stopColor="#ebdcd2" />
            <stop offset="100%" stopColor="#dfcec4" />
          </linearGradient>

          <linearGradient id="archInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#fbf3ec" />
            <stop offset="100%" stopColor="#ebd6c9" />
          </linearGradient>

          {/* Sphere marble gradients */}
          <radialGradient id="sphereGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#ebd9cd" />
            <stop offset="90%" stopColor="#c8b0a1" />
            <stop offset="100%" stopColor="#a3897a" />
          </radialGradient>
        </defs>

        {/* 1. Sky backdrop */}
        <rect width="1200" height="700" fill="url(#skyGrad)" />

        {/* 2. Rising Sun & Atmospheric Horizon Glow */}
        <circle cx="600" cy="420" r="280" fill="url(#sunGlow)" />

        {/* 3. Distant misty horizon hills / clouds */}
        <path
          d="M0 450 Q 300 435 600 440 Q 900 435 1200 450 L 1200 700 L 0 700 Z"
          fill="url(#waterGrad)"
        />

        {/* 4. Concentric Sandstone Architectural Portals (Left & Right framing) */}
        {/* Massive Archway Outer Left */}
        <path
          d="M -100 700 L -100 280 C -100 120, 40 -20, 240 -20 C 440 -20, 520 100, 520 280 L 520 700 Z"
          fill="url(#archOuter)"
          opacity="0.85"
        />
        {/* Inner Archway Left */}
        <path
          d="M -50 700 L -50 320 C -50 180, 70 50, 240 50 C 400 50, 460 160, 460 320 L 460 700 Z"
          fill="url(#archInner)"
        />

        {/* Massive Archway Outer Right */}
        <path
          d="M 1300 700 L 1300 280 C 1300 120, 1160 -20, 960 -20 C 760 -20, 680 100, 680 280 L 680 700 Z"
          fill="url(#archOuter)"
          opacity="0.85"
        />
        {/* Inner Archway Right */}
        <path
          d="M 1250 700 L 1250 320 C 1250 180, 1130 50, 960 50 C 800 50, 740 160, 740 320 L 740 700 Z"
          fill="url(#archInner)"
        />

        {/* 5. Central Sandstone Terrace Platform floating on water */}
        <path
          d="M 280 520 C 280 470, 420 440, 600 440 C 780 440, 920 470, 920 520 L 960 700 L 240 700 Z"
          fill="#fbf5ee"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="3"
        />
        {/* Step layers */}
        <path
          d="M 340 545 C 340 505, 450 480, 600 480 C 750 480, 860 505, 860 545 L 890 700 L 310 700 Z"
          fill="#f6eee4"
        />

        {/* 6. Sculptural Stone Spheres on the left terrace (Exact Mockup Match) */}
        <circle cx="120" cy="540" r="50" fill="url(#sphereGrad)" />
        <circle cx="180" cy="580" r="32" fill="url(#sphereGrad)" />
        <circle cx="215" cy="610" r="20" fill="url(#sphereGrad)" />

        {/* Subtle right spheres */}
        <circle cx="1080" cy="570" r="40" fill="url(#sphereGrad)" />

        {/* 7. Silhouette Meditating Figure in Padmasana (Exact Mockup Match) */}
        <g transform="translate(600, 505) scale(0.75)" opacity="0.88">
          {/* Head */}
          <circle cx="0" cy="-78" r="14" fill="#201a2c" />
          {/* Neck & Shoulders */}
          <path
            d="M -10 -64 C -18 -55, -28 -40, -32 -25 C -35 -15, -30 0, -26 12 L 26 12 C 30 0, 35 -15, 32 -25 C 28 -40, 18 -55, 10 -64 Z"
            fill="#201a2c"
          />
          {/* Crossed legs / Base */}
          <ellipse cx="0" cy="18" rx="42" ry="14" fill="#201a2c" />
          {/* Soft shadow under figure */}
          <ellipse cx="0" cy="30" rx="46" ry="6" fill="rgba(80,60,90,0.18)" />
        </g>

        {/* 8. Soft atmospheric light beam from above */}
        <polygon
          points="520,0 680,0 800,700 400,700"
          fill="url(#sunGlow)"
          opacity="0.12"
        />
      </svg>
    </div>
  );
}

