import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import type { TraitsIllustrationPillShape } from "./TraitsIllustration.types";

// The pills of the illustration: their colour, the width of the line that
// stands for a name, and whether the trait is earned.
export const TRAIT_PILLS: TraitsIllustrationPillShape[] = [
  {
    id: "first",
    color: PLACEHOLDER_ORIENTATIONS.purple.color ?? "",
    width: "w-14",
    isEarned: true,
  },
  {
    id: "second",
    color: PLACEHOLDER_ORIENTATIONS.orange.color ?? "",
    width: "w-10",
    isEarned: false,
  },
  {
    id: "third",
    color: PLACEHOLDER_ORIENTATIONS.turquoise.color ?? "",
    width: "w-16",
    isEarned: true,
  },
  {
    id: "fourth",
    color: PLACEHOLDER_ORIENTATIONS.blue.color ?? "",
    width: "w-12",
    isEarned: false,
  },
];
