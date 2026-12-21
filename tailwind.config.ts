import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#293054", 900: "#1c2140", 800: "#222947", 700: "#293054" },
        mint: "#1BFFC3",
        ice: "#E7F1F9",
        mist: "#ECF2F2",
        brand: { DEFAULT: "#C423F9", dark: "#a519d4" },
        teal: { DEFAULT: "#00b1b1", deep: "#0b6b5e" },
        fx: { green: "#0B6B5E", blue: "#2F4A8A" },
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1320px" },
    },
  },
  plugins: [],
} satisfies Config;
