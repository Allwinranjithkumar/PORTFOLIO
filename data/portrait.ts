/**
 * The dot portrait in the hero. It regroups from one shot into the next, in this
 * order, and starts again after the last one. Each shot is one gray picture, twice as wide as
 * the portrait: brightness on the left half, depth on the right (white is close).
 * `still` shows with reduced motion and when WebGL is missing.
 */
export const portrait = {
  shots: [
    "/portrait/glasses.webp",
    "/portrait/rooftop.webp",
    "/portrait/sunglasses.webp",
  ],
  /** The photo on the pass in the contact section. */
  pass: "/portrait/pass.webp",
  still: "/portrait/still.webp",
  width: 960,
  height: 1200,
};
