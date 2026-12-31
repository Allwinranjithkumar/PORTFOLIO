import type { Config } from "tailwindcss";
import { colors, rgba } from "./lib/theme";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  // Hover styles apply only on devices that can really hover.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        bg: colors.bg,
        surface: { DEFAULT: colors.surface, 2: colors.surface2 },
        line: colors.line,
        text: colors.text,
        muted: colors.muted,
        accent: { DEFAULT: colors.accent, soft: colors.accentSoft, deep: colors.accentDeep },
        ink: { DEFAULT: colors.ink, soft: colors.inkSoft },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-antonio)", "Arial Narrow", "sans-serif"],
      },
      // Large headings keep a 1.05 line height at every size.
      fontSize: {
        "5xl": ["3rem", "1.05"],
        "6xl": ["3.75rem", "1.05"],
        "7xl": ["4.5rem", "1.05"],
        "8xl": ["6rem", "1.05"],
      },
      // Room for the name with the role under it. A phone on its side has less.
      screens: { tall: { raw: "(min-height: 500px)" } },
      maxWidth: { content: "1200px" },
      backgroundImage: {
        logo: `linear-gradient(135deg, ${colors.accent}, ${colors.accentSoft})`,
        glow: `radial-gradient(closest-side, ${rgba(colors.accent, 0.25)}, ${rgba(colors.accent, 0.17)} 28%, ${rgba(colors.accent, 0.08)} 55%, ${rgba(colors.accent, 0.025)} 78%, ${rgba(colors.accent, 0)})`,
      },
    },
  },
  plugins: [],
};

export default config;
