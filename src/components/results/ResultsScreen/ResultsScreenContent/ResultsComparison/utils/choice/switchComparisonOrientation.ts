import { ComparisonMode } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import { findOrientation } from "@/utils/orientation/findOrientation";

import {
  type ComparisonContext,
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";
import { toComparingState } from "../toComparingState";

// The quick switch of a running comparison with an orientation: the
// comparison moves to another offered orientation at once, without the
// picker. The view shown stays when the new comparison has it.
export const switchComparisonOrientation = (
  state: ComparisonState,
  orientationId: string,
  offered: readonly Orientation[],
  context: ComparisonContext,
): ComparisonState => {
  const orientation = findOrientation([...offered], orientationId);

  if (
    state.status !== ComparisonStatus.Comparing ||
    state.other.mode !== ComparisonMode.Orientation ||
    !orientation
  ) {
    return state;
  }

  const next = toComparingState(
    { mode: ComparisonMode.Orientation, orientation },
    context,
  );

  return state.view && next.views.includes(state.view)
    ? { ...next, view: state.view }
    : next;
};
