import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0D",
        surface: "#16161B",
        surface2: "#1E1E26",
        ink: "#F5F5F0",
        muted: "#8A8A93",
        volt: "#E6FF3C",
        shock: "#7B5CFF",
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-grotesk)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.4" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseVolt: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(230,255,60,0.35)" },
          "50%": { boxShadow: "0 0 0 10px rgba(230,255,60,0)" },
        },
      },
      animation: {
        flicker: "flicker 4s linear infinite",
        marquee: "marquee 28s linear infinite",
        pulseVolt: "pulseVolt 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
