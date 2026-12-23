import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { SurveyAnswerKind } from "@/types/survey";

// How many earlier questions the person's own percent stands for in a scene:
// few enough for one sample answer to be seen on the bar.
export const OWN_VALUE_WEIGHT = 2;

// The four answers to a sample statement, in the order of the scale: the
// words the questionnaire uses, and the points the orientation gets for them.
export const SAMPLE_ANSWERS: readonly {
  step: SurveyAnswerKind;
  label: MessageDescriptor;
  points: number;
}[] = [
  { step: "strongly-agree", label: msg`Zdecydowanie za`, points: 2 },
  { step: "agree", label: msg`Częściowo za`, points: 1 },
  { step: "disagree", label: msg`Częściowo przeciw`, points: 0 },
  { step: "strongly-disagree", label: msg`Zdecydowanie przeciw`, points: 0 },
];

// The most points one sample answer gives.
export const SAMPLE_ANSWER_MAX_POINTS = 2;

// A value drawn by a scene that was opened without a result.
export const SAMPLE_VALUE = 50;
