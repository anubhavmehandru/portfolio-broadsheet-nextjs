import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: c("--c-paper"),
        "paper-dim": c("--c-paper-dim"),
        ink: c("--c-ink"),
        "ink-soft": c("--c-ink-soft"),
        "ink-faint": c("--c-ink-faint"),
        rule: c("--c-rule"),
        signal: c("--c-signal"),
        "signal-deep": c("--c-signal-deep"),
        "on-signal": c("--c-on-signal"),
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-hanken)", "system-ui", "sans-serif"],
        mono: ["var(--font-jb)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        mega: "-0.04em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
