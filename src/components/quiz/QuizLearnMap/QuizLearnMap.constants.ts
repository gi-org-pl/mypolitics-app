import type { CompassMapPoint } from "@/components/shared/CompassMap/CompassMap.types";
import { PLACEHOLDER_COLORS } from "@/constants/illustration";

import type { QuizLearnMapAnswerShape } from "./QuizLearnMap.types";

// Where the dot stands after each answer: it starts in the middle and every
// answer throws it far across the map - bigger moves than real answers make,
// for the presentation (the owner's feedback, #606) - and it settles near the
// middle, where the module names the centre.
export const MAP_POINTS: readonly CompassMapPoint[] = [
  { x: 0, y: 0 },
  { x: 0.62, y: 0.5 },
  { x: -0.58, y: 0.42 },
  { x: 0.46, y: -0.6 },
  { x: 0.08, y: 0.06 },
];

// The answers that come in one by one: a disc in a brand colour and a bar.
export const MAP_ANSWERS: readonly QuizLearnMapAnswerShape[] = [
  { color: PLACEHOLDER_COLORS.green, widthClassName: "w-3/4" },
  { color: PLACEHOLDER_COLORS.red, widthClassName: "w-1/2" },
  { color: PLACEHOLDER_COLORS.blue, widthClassName: "w-2/3" },
  { color: PLACEHOLDER_COLORS.green, widthClassName: "w-3/5" },
];
