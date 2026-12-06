import { RESULT_MODULE_REQUIREMENTS } from "@/constants/quiz-draft";

// What a module of a type points at, for saying what it is missing: the two
// axes of a compass, axes, or orientations.
export const getMissingKind = (
  type: string,
): "orientations" | "axes" | "compass" => {
  const needs = RESULT_MODULE_REQUIREMENTS[type];

  if (needs?.axisKinds) return "compass";

  return needs && needs.axes > 0 ? "axes" : "orientations";
};
