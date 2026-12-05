import { PLACEHOLDER_COLORS } from "@/constants/illustration";
import type { TraitsIllustrationPillShape } from "./TraitsIllustration.types";

// The pills of the illustration: their colour, the width of the line that
// stands for a name, and whether the trait is earned.
export const TRAIT_PILLS: TraitsIllustrationPillShape[] = [
  {
    id: "first",
    color: PLACEHOLDER_COLORS.purple,
    width: "w-14",
    isEarned: true,
  },
  {
    id: "second",
    color: PLACEHOLDER_COLORS.orange,
    width: "w-10",
    isEarned: false,
  },
  {
    id: "third",
    color: PLACEHOLDER_COLORS.turquoise,
    width: "w-16",
    isEarned: true,
  },
  {
    id: "fourth",
    color: PLACEHOLDER_COLORS.blue,
    width: "w-12",
    isEarned: false,
  },
];

// The earned pills, in the order they light up: one step each.
export const EARNED_PILL_IDS = TRAIT_PILLS.filter(
  ({ isEarned }) => isEarned,
).map(({ id }) => id);
