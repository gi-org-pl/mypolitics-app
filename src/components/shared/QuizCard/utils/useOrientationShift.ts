import { useEffect, useState } from "react";

import { QUIZ_CARD_GLOW_MS, QUIZ_CARD_SHIFT_MS } from "../QuizCard.constants";
import type { QuizCardShift } from "../QuizCard.types";

// The movement to a new step, drawn as the orientations sliding one place
// from where they stood: while it lasts the row keeps the old first
// orientation and moves by one place; when it ends the row starts at the new
// one, back in place, which looks the same. The orientations are in full
// colour while they move and a moment after.
export const useOrientationShift = (step: number): QuizCardShift => {
  const [offset, setOffset] = useState(step);
  const [isGlowing, setIsGlowing] = useState(false);
  const isShifting = offset !== step;

  useEffect(() => {
    if (!isShifting) return;

    const timer = setTimeout(() => {
      setOffset(step);
      setIsGlowing(true);
    }, QUIZ_CARD_SHIFT_MS);

    return () => clearTimeout(timer);
  }, [isShifting, step]);

  useEffect(() => {
    if (!isGlowing) return;

    const timer = setTimeout(() => setIsGlowing(false), QUIZ_CARD_GLOW_MS);

    return () => clearTimeout(timer);
  }, [isGlowing]);

  return { offset, isShifting, isLit: isShifting || isGlowing };
};
