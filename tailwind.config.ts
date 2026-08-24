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
        background: "#09090b",
        surface: {
          DEFAULT: "#141417",
          hover: "#1a1a1f",
          active: "#202026",
          dark: "#0d0d10",
        },
        border: {
          DEFAULT: "#222227",
          subtle: "#1c1c21",
          bright: "#35353d",
          accent: "#bf5af2",
        },
        accent: {
          DEFAULT: "#bf5af2",
          hover: "#d17cf7",
          dark: "#9a35cc",
          muted: "rgba(191, 90, 242, 0.15)",
          glow: "rgba(191, 90, 242, 0.4)",
        },
        foreground: {
          DEFAULT: "#f4f4f7",
          muted: "#8a8a93",
          subtle: "#62626b",
          highlight: "#ffffff",
        },
        status: {
          online: "#22c55e",
          warning: "#eab308",
          critical: "#ef4444",
          standby: "#3b82f6",
        }
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Geist Mono",
          "Space Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        sans: [
          "Inter",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "2px",
        md: "4px",
        lg: "4px",
        xl: "4px",
        "2xl": "4px",
      },
      boxShadow: {
        "pop-accent": "3px 3px 0px #bf5af2",
        "pop-accent-sm": "2px 2px 0px #bf5af2",
        "pop-accent-lg": "5px 5px 0px #bf5af2",
        "pop-white": "3px 3px 0px #f4f4f7",
        "pop-dark": "3px 3px 0px #222227",
      },
      animation: {
        "radar-sweep": "radar-sweep 4s linear infinite",
        "pulse-glow": "pulse-glow 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite",
        "ticker": "ticker 25s linear infinite",
      },
      keyframes: {
        "radar-sweep": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "ticker": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
