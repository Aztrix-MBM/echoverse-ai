export function RealityPodArt() {
  return (
    <svg
      className="h-full w-full object-cover"
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Planet sphere gradient */}
        <radialGradient id="planetCore" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#d5c4fb" />
          <stop offset="60%" stopColor="#7a5df2" />
          <stop offset="90%" stopColor="#3b208c" />
          <stop offset="100%" stopColor="#1e0c52" />
        </radialGradient>

        <radialGradient id="podGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#f8d6c4" stopOpacity="0.6" />
          <stop offset="80%" stopColor="#d5c2fa" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#d5c2fa" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="sculptureShell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#fdf7f2" />
          <stop offset="100%" stopColor="#ebdcd0" />
        </linearGradient>
      </defs>

      {/* Background ambient glow */}
      <circle cx="160" cy="160" r="140" fill="url(#podGlow)" />

      {/* Sculptural Organic Curved Shell Base (Outer Pod) */}
      <path
        d="M 60 160 C 60 70, 120 40, 200 40 C 260 40, 290 80, 290 140 C 290 220, 230 280, 150 280 C 80 280, 60 230, 60 160 Z"
        fill="url(#sculptureShell)"
        filter="drop-shadow(0 15px 30px rgba(110,80,140,0.15))"
      />

      {/* Inner Pod Cavity */}
      <ellipse
        cx="165"
        cy="155"
        rx="92"
        ry="86"
        fill="#f3e8de"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="3"
      />

      {/* Central Glowing Planetary Orb */}
      <circle
        cx="165"
        cy="155"
        r="68"
        fill="url(#planetCore)"
        filter="drop-shadow(0 10px 25px rgba(116,93,240,0.45))"
      />

      {/* Atmospheric planetary ring */}
      <ellipse
        cx="165"
        cy="155"
        rx="82"
        ry="24"
        stroke="#ffffff"
        strokeWidth="3"
        fill="none"
        opacity="0.85"
        transform="rotate(-20 165 155)"
      />
    </svg>
  );
}

