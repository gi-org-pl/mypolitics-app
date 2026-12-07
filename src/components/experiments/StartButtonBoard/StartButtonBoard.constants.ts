import type { StartButtonBoardRowProps } from "./StartButtonBoardRow/StartButtonBoardRow.types";

// The concepts in the order of the board, each with its name and what it
// shows. The board is a tool for choosing, read in Storybook only, so its
// words are not translated.
export const BOARD_ROWS: readonly Omit<
  StartButtonBoardRowProps,
  "isMotionReduced"
>[] = [
  {
    concept: "bars",
    name: "A. Bars",
    description:
      "The three bars of the myPolitics sign grow out of the triangle, in the colours of the colour logomark, and slide back into it when pressed.",
  },
  {
    concept: "compass",
    name: "B. Compass",
    description:
      "The axes of a compass grow, a quadrant sweeps round like a needle and the taker's dot lands in it.",
  },
  {
    concept: "progress",
    name: "C. Progress",
    description:
      "Six segments in the quiz colours fill one after another, like answered questions, and the triangle steps forward.",
  },
];
