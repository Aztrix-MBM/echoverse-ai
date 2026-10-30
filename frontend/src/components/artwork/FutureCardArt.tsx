export function FutureCardArt() {
  return (
    <svg
      className="h-full w-full object-cover"
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="futureSky" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#d5eff9" />
          <stop offset="35%" stopColor="#98dbf3" />
          <stop offset="70%" stopColor="#4bb9df" />
          <stop offset="100%" stopColor="#1a789a" />
        </linearGradient>
        <radialGradient id="futureGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#c2edfc" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#4bb9df" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="280" fill="url(#futureSky)" />

      {/* Sun glow */}
      <circle cx="160" cy="140" r="95" fill="url(#futureGlow)" />

      {/* Futuristic spires / architecture silhouette */}
      <polygon points="60,240 75,170 85,170 100,240" fill="#0f4559" opacity="0.6" />
      <polygon points="110,240 120,150 130,150 140,240" fill="#0c3747" opacity="0.75" />
      <polygon points="180,240 190,140 200,140 215,240" fill="#0c3747" opacity="0.75" />
      <polygon points="230,240 240,165 250,165 265,240" fill="#0f4559" opacity="0.6" />

      {/* Floating platform */}
      <path
        d="M 40 230 Q 160 215 280 230 L 300 280 L 20 280 Z"
        fill="#082834"
      />

      {/* Meditating silhouette figure */}
      <g transform="translate(160, 205) scale(0.65)">
        <circle cx="0" cy="-65" r="12" fill="#04151c" />
        <path
          d="M -8 -52 C -15 -44, -22 -32, -26 -20 C -28 -10, -24 2, -20 10 L 20 10 C 24 2, 28 -10, 26 -20 C 22 -32, 15 -44, 8 -52 Z"
          fill="#04151c"
        />
        <ellipse cx="0" cy="14" rx="34" ry="11" fill="#04151c" />
      </g>
    </svg>
  );
}

