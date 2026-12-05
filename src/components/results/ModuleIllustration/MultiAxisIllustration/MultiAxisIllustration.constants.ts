import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import type { MultiAxisIllustrationAxisShape } from "./MultiAxisIllustration.types";

// The axes of the group: the main one first, then the narrower ones.
export const MULTI_AXIS_GROUP: MultiAxisIllustrationAxisShape[] = [
  {
    id: "main",
    start: PLACEHOLDER_ORIENTATIONS.red,
    end: PLACEHOLDER_ORIENTATIONS.green,
    value: 65,
  },
  {
    id: "narrow-first",
    start: PLACEHOLDER_ORIENTATIONS.purple,
    end: PLACEHOLDER_ORIENTATIONS.turquoise,
    value: 40,
  },
  {
    id: "narrow-second",
    start: PLACEHOLDER_ORIENTATIONS.orange,
    end: PLACEHOLDER_ORIENTATIONS.blue,
    value: 75,
  },
];
