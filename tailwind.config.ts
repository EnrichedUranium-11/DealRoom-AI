import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core — near-blacks with slight warmth
        obsidian: "#0A0A08", // True background
        vault: "#111110", // Card backgrounds
        chamber: "#1A1A18", // Elevated surfaces, sidebars
        steel: "#242422", // Hover states, subtle borders
        iron: "#2E2E2C", // Input backgrounds

        // Typography
        ivory: "#F5F4EF", // Primary text
        parchment: "#C8C7C0", // Secondary text
        slate: "#7A7A75", // Muted text, captions
        ash: "#4A4A47", // Disabled, placeholders

        // Gold — the accent system
        gold: "#C9A84C", // Primary accent — Blackstone gold
        "gold-light": "#D4B96A", // Hover state for gold
        "gold-dim": "#8A7233", // Low-emphasis gold
        "gold-glow": "rgba(201, 168, 76, 0.08)", // Gold halo

        // Status
        emerald: "#2D6A4F", // Success
        ruby: "#7C2D2D", // Error
        "amber-dark": "#7C5C1E", // Warning
        sapphire: "#1B3A5C", // Info / selected

        // Borders
        "border-dim": "#252524",
        "border-mid": "#333331",
        "border-gold": "rgba(201, 168, 76, 0.25)",
      },
      borderRadius: {
        DEFAULT: "2px",
        sm: "1px",
        lg: "4px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
