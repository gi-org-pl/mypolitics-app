import type { HalfwayCheckpointCard } from "@/types/checkpoint";

// The card that is the same in every quiz and says nothing of the taker.
export const EXAMPLE_CARD: HalfwayCheckpointCard = {
  type: "halfway",
  boundary: 51,
  line: { pool: "halfway", index: 1 },
  percent: 50,
  minutes: 7,
};

// The example is a picture of a card: its buttons are left out, with the row
// they stand in.
export const EXAMPLE_CLASS_NAME =
  "pt-2 [&_button]:hidden [&_div:has(>button)]:hidden";
