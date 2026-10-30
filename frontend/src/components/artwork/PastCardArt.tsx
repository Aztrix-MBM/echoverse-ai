export function PastCardArt() {
  return (
    <svg
      className="h-full w-full object-cover"
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="pastSky" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fde0cc" />
          <stop offset="40%" stopColor="#f8b68f" />
          <stop offset="75%" stopColor="#f28d58" />
          <stop offset="100%" stopColor="#db6835" />
        </linearGradient>
        <radialGradient id="pastSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#ffe6cc" stopOpacity="0.8" />
          <stop offset="70%" stopColor="#f99e69" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f28d58" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="280" fill="url(#pastSky)" />

      {/* Sun glow */}
      <circle cx="160" cy="150" r="110" fill="url(#pastSun)" />

      {/* Mountains */}
      <path
        d="M-20 200 Q 60 160 140 185 Q 220 150 340 210 L 340 280 L -20 280 Z"
        fill="#8a4123"
        opacity="0.35"
      />
      <path
        d="M-20 215 Q 80 185 170 205 Q 260 180 340 220 L 340 280 L -20 280 Z"
        fill="#4f2115"
        opacity="0.75"
      />

      {/* Silhouette meditating figure overlooking sunset */}
      <g transform="translate(160, 215) scale(0.65)">
        <circle cx="0" cy="-65" r="12" fill="#1b1219" />
        <path
          d="M -8 -52 C -15 -44, -22 -32, -26 -20 C -28 -10, -24 2, -20 10 L 20 10 C 24 2, 28 -10, 26 -20 C 22 -32, 15 -44, 8 -52 Z"
          fill="#1b1219"
        />
        <ellipse cx="0" cy="14" rx="34" ry="11" fill="#1b1219" />
      </g>
    </svg>
  );
}

