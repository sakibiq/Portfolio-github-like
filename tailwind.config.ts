import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
        syne: ["Syne", "sans-serif"],
      },
      colors: {
        gh: {
          bg: "#0d1117",
          bg2: "#161b22",
          bg3: "#21262d",
          border: "#30363d",
          border2: "#484f58",
          text: "#e6edf3",
          text2: "#8b949e",
          text3: "#6e7681",
          blue: "#58a6ff",
          green: "#3fb950",
          orange: "#f0883e",
          purple: "#bc8cff",
          pink: "#f778ba",
          yellow: "#e3b341",
          red: "#ff7b72",
        },
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
