import { msg } from "@lingui/core/macro";

import type { EduQuizScreensAxis } from "./EduQuizScreens.types";

// The axes of the result phone: the working axes of the history quiz's
// concept, with example values.
export const EDU_QUIZ_SCREENS_AXES: EduQuizScreensAxis[] = [
  { start: msg`Ugoda`, startValue: 55, end: msg`Walka`, endValue: 45 },
  {
    start: msg`Zasady`,
    startValue: 41,
    end: msg`Skuteczność`,
    endValue: 59,
  },
  {
    start: msg`Ewolucja`,
    startValue: 68,
    end: msg`Rewolucja`,
    endValue: 32,
  },
  { start: msg`Interesy`, startValue: 38, end: msg`Idee`, endValue: 62 },
];

// The colours of the two ends of every axis on the phone.
export const EDU_QUIZ_SCREENS_START_COLOR = "#0092B8";
export const EDU_QUIZ_SCREENS_END_COLOR = "#BC831A";
