// Where the three people stand on each of the two axes at each step, in % of
// the axis: they walk towards each other and keep their order, at least 18%
// apart on every step, so with one easing for all of them they never
// overlap, and end side by side.
export const COMPARISON_TRACKS: readonly (readonly (readonly number[])[])[] = [
  [
    [6, 94, 70],
    [20, 80, 50],
    [32, 68, 50],
  ],
  [
    [90, 10, 34],
    [76, 22, 46],
    [68, 32, 50],
  ],
];

// The steps: apart, closer, side by side, and the agreement.
export const COMPARISON_STEP_COUNT = 4;

// How long the agreement takes to count up.
export const COMPARISON_COUNT_MS = 1200;

// The agreement the illustration shows: an example value, not data.
export const COMPARISON_EXAMPLE_AGREEMENT = 78;
