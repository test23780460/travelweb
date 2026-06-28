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
        sand: {
          50: "#faf8f5",
          100: "#f3efe8",
          200: "#e8dfd2",
          300: "#d4c4ad",
        },
        ocean: {
          50: "#f0f7fa",
          100: "#d9ecf2",
          200: "#b3d9e6",
          300: "#7eb8cc",
          400: "#4a9bb0",
          500: "#2a7a8c",
          600: "#1f5f6e",
          700: "#184a56",
          800: "#123840",
        },
        forest: {
          50: "#f2f6f3",
          100: "#dfe9e2",
          200: "#c5d9cb",
          500: "#3d6b4f",
          600: "#2f5340",
          700: "#243f31",
        },
        stone: {
          50: "#f7f6f4",
          100: "#ebe8e3",
          500: "#8a8278",
          600: "#6b655c",
          700: "#524d46",
          800: "#3d3934",
          900: "#2a2724",
        },
        sunset: {
          100: "#fde8d8",
          400: "#e8956a",
          500: "#d4734a",
          600: "#b85a35",
        },
        sky: {
          100: "#e3f0f8",
          400: "#7eb8d9",
          500: "#4a9bc7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px rgba(42, 39, 36, 0.08)",
        card: "0 2px 12px rgba(42, 39, 36, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
