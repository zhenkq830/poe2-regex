import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // POE2 暗黑主题色系
        root: "#0a0a10",
        surface: "#0f0f1a",
        card: "#16162a",
        glass: "rgba(22, 22, 42, 0.55)",
        border: {
          subtle: "rgba(255, 255, 255, 0.05)",
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          active: "rgba(201, 164, 75, 0.35)",
        },
        gold: {
          DEFAULT: "#c9a44b",
          light: "#d4b96a",
          glow: "rgba(201, 164, 75, 0.18)",
        },
        cyan: {
          DEFAULT: "#4fc3f7",
          glow: "rgba(79, 195, 247, 0.12)",
        },
        purple: {
          DEFAULT: "#7c4dff",
          glow: "rgba(124, 77, 255, 0.15)",
        },
        text: {
          primary: "#e0ddda",
          secondary: "#8a8780",
          dim: "#5c5a55",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 4px rgba(201, 164, 75, 0.15)" },
          "100%": { boxShadow: "0 0 16px rgba(201, 164, 75, 0.3)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
