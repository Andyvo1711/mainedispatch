import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#161c1d",
        "deep-pine": "#1d302b",
        pine: "#30483f",
        atlantic: "#385865",
        "atlantic-dark": "#263f49",
        fog: "#c8d0cf",
        "fog-light": "#e4e7e3",
        salt: "#f1efe8",
        paper: "#faf9f5",
        granite: "#9b9d98",
        "signal-red": "#ad4b3f",
        "dock-yellow": "#d2a150",
        muted: "#6e7775",
        line: "#d2d0c8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Didot", "Georgia", "serif"],
        serif: ["var(--font-literata)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        prose: "42rem",
      },
    },
  },
  plugins: [],
};

export default config;
