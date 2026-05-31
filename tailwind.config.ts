import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0066FF",
          dark: "#0047CC",
        },
        accent: "#00D4AA",
        warning: "#FF8C00",
        danger: "#FF3B3B",
        success: "#00C853",
        surface: {
          DEFAULT: "#F8FAFF",
          2: "#FFFFFF",
          dm: "#0D0D17",
          "dm-2": "#151525",
          "dm-3": "#1E1E34",
        },
      },
      fontFamily: {
        syne: ["var(--font-syne)"],
        sans: ["var(--font-dm-sans)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,102,255,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
