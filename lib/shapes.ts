/**
 * Soft shapes, described by their radius at each angle. The background shader
 * uses the same formulas (see `radius` in components/Background.tsx).
 */
const outlines: ((a: number) => number)[] = [
  // pebble
  (a) => 1 + 0.09 * Math.sin(2 * a + 0.6) + 0.06 * Math.sin(3 * a),
  // scalloped edge
  (a) => 1 + 0.07 * Math.cos(9 * a),
  // clover
  (a) => 1 + 0.17 * Math.cos(4 * a),
  // cushion
  (a) => Math.pow(Math.cos(a) ** 4 + Math.sin(a) ** 4, -0.25),
  // flower
  (a) => 1 + 0.14 * Math.cos(5 * a),
];

const POINTS = 180;

/** SVG path of a shape centered on (x, y). `size` is the distance it covers in every direction. */
export function shapePath(kind: number, x: number, y: number, size: number, turn = 0) {
  const outline = outlines[kind % outlines.length];
  let d = "";
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * Math.PI * 2;
    // 0.83 is the smallest radius above, so the shape always reaches `size`.
    const r = (outline(a) / 0.83) * size;
    d += `${i ? "L" : "M"}${(x + Math.cos(a + turn) * r).toFixed(1)} ${(y + Math.sin(a + turn) * r).toFixed(1)}`;
  }
  return `${d}Z`;
}

let deck: number[] = [];

/** Deals every shape once, in random order, before repeating any. */
export function dealShape() {
  if (!deck.length) deck = outlines.map((_, i) => i).sort(() => Math.random() - 0.5);
  return deck.pop()!;
}
