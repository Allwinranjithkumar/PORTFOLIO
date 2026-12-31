/**
 * Where the dots are on their way down the page. DotPortrait writes it every
 * frame, and the soft shapes in Background read it, so both move as one.
 */
export const dotFlow = {
  /** False without the dots: other pages, reduced motion, no WebGL. */
  on: false,
  /** Scroll position the dots have reached. It trails the real one a little. */
  pos: 0,
  /** Number of the shape the dots come from (0 is the portrait) and 0 to 1 towards the next. */
  stage: 0,
  morph: 0,
  /** 1 while the dots hold a shape beside the text, 0 while they are loose. */
  hold: 0,
  /** Center and height of that shape on the screen, in px. */
  home: [0, 0, 0],
  /** 0 to 1 on the way to the next shape, and how often the dots cross over and back on the way. */
  way: 0,
  trips: 1,
};

/**
 * Side of the screen, from 1 (right) to -1 (left), on the way from one shape to
 * the next. Every trip starts and ends on the right, where the shapes form, and
 * waits a moment at each side. `late` makes a follower trail behind.
 */
export function swing(t: number, trips: number, late = 0) {
  const held = late * Math.min(1, t * 6, (1 - t) * 6);
  const wave = Math.cos((t * trips - held) * Math.PI * 2) * 1.35;
  return Math.sin((Math.max(-1, Math.min(1, wave)) * Math.PI) / 2);
}
