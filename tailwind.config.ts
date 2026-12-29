import type { Config } from "tailwindcss";
import { ATOMIC_COLORS } from "./src/components/themes/RetroAtomic/palette";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // Plain modules hold class strings too (lib/cv/masonry.ts deals every world its list columns).
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Retro Atomic, fed from its palette: bg-atomic-ink, text-atomic-phosphor, border-atomic-yellow/30.
        atomic: ATOMIC_COLORS,
        // The plain pages' colours (src/styles/plain.css), which switch with their light and dark theme.
        paper: "var(--paper)",
        bar: "var(--bar)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        link: "var(--link)",
        line: "var(--line)",
      },
    },
  },
  plugins: [],
};
export default config;
