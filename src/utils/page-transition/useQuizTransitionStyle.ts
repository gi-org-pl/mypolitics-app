import type { CSSProperties } from "react";

import { QUIZ_TRANSITION_CLASS } from "@/constants/page-transition";

import {
  isQuizTransitionNamed,
  type QuizTransitionPlace,
} from "./isQuizTransitionNamed";
import { toQuizTransitionName } from "./toQuizTransitionName";
import { usePageTransitionPaths } from "./usePageTransitionPaths";

// The style that names the picture of a quiz while it grows from its card
// into the band of its landing page, or back (`isQuizTransitionNamed`), and
// nothing the rest of the time: a name kept on all the time would meet the
// same name on the next view's other card and stop the transition, and the
// prerendered HTML has none.
export const useQuizTransitionStyle = (
  slug: string,
  place: QuizTransitionPlace,
): CSSProperties | undefined => {
  const paths = usePageTransitionPaths();

  return paths !== undefined && isQuizTransitionNamed(slug, place, paths)
    ? {
        viewTransitionName: toQuizTransitionName(slug),
        viewTransitionClass: QUIZ_TRANSITION_CLASS,
      }
    : undefined;
};
