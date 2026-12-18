import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lime: "#A3E635",
        dolphin: "#0EA5E9",
        amethyst: "#A855F7",
        ink: "#181326",
        paper: "#FBFAFE",
      },
      fontFamily: { sans: ["var(--font-poppins)", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
