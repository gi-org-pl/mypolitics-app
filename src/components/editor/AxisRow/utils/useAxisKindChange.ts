import { useState } from "react";

import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AxisSide } from "@/types/quiz-draft";

import { AXIS_SIDES } from "../AxisRow.constants";
import type { AxisRowAxis } from "../AxisRow.types";

// A change of an axis's type. A type that takes fewer orientations per end
// than an end holds - a compass axis made regular - waits for the author to
// say which orientation each crowded end keeps; any other is made at once.
export const useAxisKindChange = (
  axis: Pick<AxisRowAxis, "sides">,
  onKindChange: (
    kind: string,
    keep?: Partial<Record<AxisSide, string>>,
  ) => void,
) => {
  const [pendingKind, setPendingKind] = useState<string | null>(null);
  const limit = pendingKind ? AXIS_KINDS[pendingKind]?.sideLimit : undefined;
  const crowdedSides =
    limit === undefined
      ? []
      : AXIS_SIDES.filter((side) => axis.sides[side].length > limit);

  return {
    pendingKind,
    crowdedEnds: crowdedSides.map((side) => ({
      side,
      orientations: axis.sides[side],
    })),
    request: (kind: string) => {
      const sideLimit = AXIS_KINDS[kind]?.sideLimit;
      const isCrowded =
        sideLimit !== undefined &&
        AXIS_SIDES.some((side) => axis.sides[side].length > sideLimit);

      if (isCrowded) setPendingKind(kind);
      else onKindChange(kind);
    },
    confirm: (keep: Partial<Record<AxisSide, string>>) => {
      if (pendingKind) onKindChange(pendingKind, keep);
      setPendingKind(null);
    },
    cancel: () => setPendingKind(null),
  };
};
