import type { AxisSide } from "@/types/quiz-draft";

// The drop target name of one end of an axis, which a "place" action of the
// drag layer carries back: "axis:<axis id>:start" or "axis:<axis id>:end".
export const getAxisEndTargetId = (axisId: string, side: AxisSide) =>
  `axis:${axisId}:${side}`;
