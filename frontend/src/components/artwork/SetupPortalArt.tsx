export function SetupPortalArt() {
  return (
    <svg
      className="h-full w-full object-cover"
      viewBox="0 0 380 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="portalSky" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#e3eefc" />
          <stop offset="40%" stopColor="#f7e1f0" />
          <stop offset="70%" stopColor="#fde0cf" />
          <stop offset="100%" stopColor="#f8c8ad" />
        </linearGradient>

        <linearGradient id="portalArch" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f9f0ea" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#edd8cb" stopOpacity="0.85" />
        </linearGradient>

        <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#fedfc9" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#f8c8ad" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky backdrop */}
      <rect width="380" height="540" fill="url(#portalSky)" />

      {/* Horizon glow */}
      <circle cx="190" cy="300" r="160" fill="url(#portalGlow)" />

      {/* Distant Mountains */}
      <path
        d="M-20 340 Q 80 290 190 325 Q 300 280 400 350 L 400 540 L -20 540 Z"
        fill="#825c56"
        opacity="0.3"
      />
      <path
        d="M-20 370 Q 100 330 200 355 Q 310 325 400 380 L 400 540 L -20 540 Z"
        fill="#4d3238"
        opacity="0.5"
      />

      {/* Water reflection */}
      <rect y="400" width="380" height="140" fill="#f8cdb5" opacity="0.7" />

      {/* Concentric Architectural Archway Portals */}
      {/* Outer Arch */}
      <path
        d="M 30 540 L 30 230 C 30 110, 100 40, 190 40 C 280 40, 350 110, 350 230 L 350 540 L 320 540 L 320 230 C 320 130, 260 70, 190 70 C 120 70, 60 130, 60 230 L 60 540 Z"
        fill="url(#portalArch)"
        filter="drop-shadow(0 8px 16px rgba(0,0,0,0.06))"
      />

      {/* Inner Arch */}
      <path
        d="M 75 540 L 75 240 C 75 150, 125 100, 190 100 C 255 100, 305 150, 305 240 L 305 540 L 290 540 L 290 240 C 290 160, 245 115, 190 115 C 135 115, 90 160, 90 240 L 90 540 Z"
        fill="#ffffff"
        opacity="0.85"
      />

      {/* Terrace Base with meditating figure */}
      <path
        d="M 90 440 C 90 410, 140 395, 190 395 C 240 395, 290 410, 290 440 L 310 540 L 70 540 Z"
        fill="#fbf5ee"
      />

      {/* Silhouette meditating figure */}
      <g transform="translate(190, 420) scale(0.6)">
        <circle cx="0" cy="-65" r="12" fill="#201a2c" />
        <path
          d="M -8 -52 C -15 -44, -22 -32, -26 -20 C -28 -10, -24 2, -20 10 L 20 10 C 24 2, 28 -10, 26 -20 C 22 -32, 15 -44, 8 -52 Z"
          fill="#201a2c"
        />
        <ellipse cx="0" cy="14" rx="34" ry="11" fill="#201a2c" />
      </g>
    </svg>
  );
}

