/**
 * Based on the "Upholstery" palette from maxibestof.one: #DB5C1D #000000
 * #363636 #F5F2EC #75246D #8F5329 #E0B81F #B6907A. The other darks, the muted
 * text and the card colors are shades mixed from those.
 *
 * Every color on the site, apart from the project cards (data/projects.ts).
 * Tailwind, the background shapes, the page transition and the share image read it.
 */
export const colors = {
  bg: "#000000",
  surface: "#121110",
  surface2: "#262422",
  line: "#363636",
  text: "#F5F2EC",
  muted: "#B3ADA4",
  accent: "#DB5C1D",
  accentSoft: "#E0B81F",
  accentDeep: "#75246D",
  /** Text on the project cards */
  ink: "#0F0D0B",
  inkSoft: "#2B2420",
};

/** Three colors flow into each other on every background shape. */
export const shapeGradients: [string, string, string][] = [
  ["#DB5C1D", "#75246D", "#E0B81F"],
  ["#75246D", "#DB5C1D", "#B6907A"],
  ["#E0B81F", "#8F5329", "#F5F2EC"],
];

/** Turns "#RRGGBB" into "rgba(r, g, b, alpha)". */
export const rgba = (hex: string, alpha: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};
