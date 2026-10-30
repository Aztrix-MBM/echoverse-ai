export function ParallelCardArt() {
  return (
    <svg
      className="h-full w-full object-cover"
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="parallelSky" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ded2f9" />
          <stop offset="30%" stopColor="#bfa9f5" />
          <stop offset="65%" stopColor="#8c68eb" />
          <stop offset="100%" stopColor="#4e2eb3" />
        </linearGradient>
        <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#d3c2fc" stopOpacity="0.6" />
          <stop offset="80%" stopColor="#8c68eb" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#8c68eb" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="280" fill="url(#parallelSky)" />

      {/* Ambient Cosmic Core */}
      <circle cx="160" cy="140" r="100" fill="url(#ringGlow)" />

      {/* Floating Glowing Concentric Orbital Rings (Exact Mockup Match) */}
      <ellipse
        cx="160"
        cy="135"
        rx="72"
        ry="28"
        stroke="#ffffff"
        strokeWidth="3.5"
        fill="none"
        opacity="0.95"
        transform="rotate(-15 160 135)"
      />
      <ellipse
        cx="160"
        cy="135"
        rx="86"
        ry="36"
        stroke="#e5dbfc"
        strokeWidth="2.5"
        fill="none"
        opacity="0.75"
        transform="rotate(22 160 135)"
      />

      {/* Terrace Base */}
      <ellipse cx="160" cy="245" rx="140" ry="45" fill="#361f75" opacity="0.85" />

      {/* Silhouette meditating figure in center */}
      <g transform="translate(160, 195) scale(0.65)">
        <circle cx="0" cy="-65" r="12" fill="#1b1226" />
        <path
          d="M -8 -52 C -15 -44, -22 -32, -26 -20 C -28 -10, -24 2, -20 10 L 20 10 C 24 2, 28 -10, 26 -20 C 22 -32, 15 -44, 8 -52 Z"
          fill="#1b1226"
        />
        <ellipse cx="0" cy="14" rx="34" ry="11" fill="#1b1226" />
      </g>
    </svg>
  );
}

