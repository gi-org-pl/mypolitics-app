import { useEffect, useState } from "react";

import {
  ORIENTATION_ROW_GLOW_MS,
  ORIENTATION_ROW_SHIFT_MS,
} from "@/constants/orientation-row";
import type { OrientationRowShift } from "@/types/orientation-row";

// The movement to a new step, drawn as the orientations sliding one place
// from where they stood: while it lasts the row keeps the old first
// orientation and moves by one place; when it ends the row starts at the new
// one, back in place, which looks the same. The orientations are in full
// colour while they move and a moment after. A row whose movement takes
// longer than a place of the cards' rows gives its own duration.
export const useOrientationShift = (
  step: number,
  durationMs = ORIENTATION_ROW_SHIFT_MS,
): OrientationRowShift => {
  const [offset, setOffset] = useState(step);
  const [isGlowing, setIsGlowing] = useState(false);
  const isShifting = offset !== step;

  useEffect(() => {
    if (!isShifting) return;

    const timer = setTimeout(() => {
      setOffset(step);
      setIsGlowing(true);
    }, durationMs);

    return () => clearTimeout(timer);
  }, [isShifting, step, durationMs]);

  useEffect(() => {
    if (!isGlowing) return;

    const timer = setTimeout(
      () => setIsGlowing(false),
      ORIENTATION_ROW_GLOW_MS,
    );

    return () => clearTimeout(timer);
  }, [isGlowing]);

  return { offset, isShifting, isLit: isShifting || isGlowing };
};
