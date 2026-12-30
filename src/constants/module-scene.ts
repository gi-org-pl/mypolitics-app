import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { PoleValues } from "@/types/module-scene";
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

// Where the marker of an axis stands in the first frame of a scene, before it
// moves to the person's own percents.
export const UNTOUCHED_VALUES: PoleValues = { start: 50, end: 50 };

// The fewest and the most results a race shows: a single one has nobody to
// overtake, and more than four rows do not fit the stage of a phone.
export const MIN_RACERS = 2;
export const MAX_RACERS = 4;

// The answers a picture is made of throw their points to it: this many of
// them, the first once the dialog or a new list is in its place, and each
// next one after the pace. An answer throws no more discs than the last
// number, whatever it weighs.
export const THROWN_ANSWERS = 4;
export const TOSS_START_MS = 300;
export const TOSS_PACE_MS = 200;
export const MAX_THROWN_DISCS = 3;
