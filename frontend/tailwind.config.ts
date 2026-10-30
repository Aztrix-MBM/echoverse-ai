import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-tertiary": "var(--text-tertiary)",
        "accent-parallel": "var(--accent-parallel)",
        "accent-past": "var(--accent-past)",
        "accent-future": "var(--accent-future)",
        "cta-dark": "var(--cta-dark)",
        "cta-dark-hover": "var(--cta-dark-hover)",
      },
      borderRadius: {
        pill: "var(--radius-pill)",
        card: "var(--radius-card)",
        arch: "var(--radius-arch)",
      },
      boxShadow: {
        glass: "var(--shadow-glass)",
        card: "var(--shadow-card)",
        glow: "var(--shadow-glow-purple)",
      },
    },
  },
  plugins: [],
};

export default config;
