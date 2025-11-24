import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          orange: "#ff6b35",
          purple: "#9d4edd",
          blue: "#3a86ff",
        },
        background: {
          dark: "#0c0c0c",
          light: "#ffffff",
        },
      },
      boxShadow: {
        glow: "0 0 45px rgba(157, 78, 221, 0.35)",
      },
      dropShadow: {
        glow: "0 15px 30px rgba(58, 134, 255, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;

