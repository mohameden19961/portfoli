import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:      "#faf8f4",
        warm:       "#f5f1eb",
        sand:       "#e8e0d4",
        dark:       "#1a1714",
        brown:      "#6b5b4e",
        accent:     "#c8792a",
        "accent-l": "#e8a86a",
        "accent-p": "#f7ead8",
        green:      "#3d6b4f",
        text:       "#3a3330",
        muted:      "#8a7d74",
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        mono:     ["'DM Mono'",          "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
