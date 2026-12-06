import { AXIS_SIDES } from "@/constants/axis";
import type { AxisSide } from "@/types/quiz-draft";

// The axis and the end a drop target name of `getAxisEndTargetId` stands
// for, or none when the name is not one of an axis end.
export const readAxisEndTargetId = (
  targetId: string,
): { axisId: string; side: AxisSide } | null => {
  const [prefix, axisId, side, ...rest] = targetId.split(":");
  const end = AXIS_SIDES.find((each) => each === side);

  return prefix === "axis" && axisId && end && rest.length === 0
    ? { axisId, side: end }
    : null;
};
