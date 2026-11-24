import type { Config } from "tailwindcss";

// Colours mirror lib/site.ts → brand.colors. Change both together.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#1F3322", deep: "#152418", soft: "#2B4530" },
        cream: { DEFAULT: "#F5EEDC", dim: "#E9DFC6" },
        gold: { DEFAULT: "#C9A04A", deep: "#B08A35", ink: "#7A5E1E" },
        sage: { DEFAULT: "#DDE3D3", deep: "#C9D2BC" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { xl: "12px" },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(31,51,34,0.25)",
        lift: "0 22px 40px -18px rgba(31,51,34,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
