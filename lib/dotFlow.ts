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
  /** Sideways drift of the loose dots, as a share of the screen width. */
  sway: 0,
};
