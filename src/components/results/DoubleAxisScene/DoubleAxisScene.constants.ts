import type { SurveyPossibleAnswer } from "@/types/survey";

// From this percent a side counts as a high one: both can be there at once.
export const HIGH_VALUE = 60;

// The size of the portrait of a side with nothing, in parts of its full size.
export const SMALLEST_PORTRAIT = 0.4;

// Before the first answer.
export const NO_ANSWERS: readonly number[] = [];

// The sample scale marks nobody's answers.
export const NOBODY: SurveyPossibleAnswer[][] = [[]];
