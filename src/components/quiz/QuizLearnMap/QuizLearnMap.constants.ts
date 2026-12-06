import type { CompassMapPoint } from "@/components/shared/CompassMap/CompassMap.types";
import { PLACEHOLDER_COLORS } from "@/constants/illustration";

import type { QuizLearnMapAnswerShape } from "./QuizLearnMap.types";

// Where the dot stands after each answer: it starts in the middle and every
// answer moves it a step; all of it stays within the centre level (under a
// third of each axis), so no quadrant is filled on the way, and it settles
// near the middle.
export const MAP_POINTS: readonly CompassMapPoint[] = [
  { x: 0, y: 0 },
  { x: 0.24, y: 0.18 },
  { x: -0.16, y: 0.24 },
  { x: 0.2, y: -0.14 },
  { x: 0.08, y: 0.06 },
];

// The answers that come in one by one: a disc in a brand colour and a bar.
export const MAP_ANSWERS: readonly QuizLearnMapAnswerShape[] = [
  { color: PLACEHOLDER_COLORS.green, widthClassName: "w-3/4" },
  { color: PLACEHOLDER_COLORS.red, widthClassName: "w-1/2" },
  { color: PLACEHOLDER_COLORS.blue, widthClassName: "w-2/3" },
  { color: PLACEHOLDER_COLORS.green, widthClassName: "w-3/5" },
];
